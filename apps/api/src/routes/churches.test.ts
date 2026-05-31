import assert from "node:assert/strict";
import test from "node:test";

import { invokeApp } from "../testRouter.js";
import { withIsolatedApiState } from "../testSupport.js";

const churchId = "grace-community";

async function getSessionCookie() {
  const signIn = await invokeApp({
    body: {
      email: "admin@gracecommunity.church",
      password: "churchos-admin",
    },
    method: "POST",
    url: "/auth/sign-in",
  });

  assert.equal(signIn.statusCode, 200);
  const sessionCookie = signIn.headers["set-cookie"];

  if (typeof sessionCookie !== "string") {
    throw new Error("Expected sign-in to return a session cookie.");
  }

  return sessionCookie;
}

async function invokeChurchRoute(
  method: string,
  url: string,
  body?: unknown,
  requestedChurchId = churchId,
) {
  return invokeApp({
    body,
    headers: {
      cookie: await getSessionCookie(),
    },
    method,
    url: `/churches/${requestedChurchId}${url}`,
  });
}

test("church routes create and update an event", async () => {
  await withIsolatedApiState(async () => {
    const createResponse = await invokeChurchRoute("POST", "/events", {
      title: "Prayer Night",
      teamId: "hospitality",
      startsAt: "2026-03-22T01:00:00.000Z",
      endsAt: "2026-03-22T02:30:00.000Z",
      location: "Chapel",
      notes: "Need prayer team coverage.",
    });

    assert.equal(createResponse.statusCode, 201);
    const eventId = (createResponse.body as { data: { id: string } }).data.id;

    const updateResponse = await invokeChurchRoute("PATCH", `/events/${eventId}`, {
      title: "Prayer Night Updated",
      teamId: "hospitality",
      startsAt: "2026-03-22T01:15:00.000Z",
      endsAt: "2026-03-22T02:45:00.000Z",
      location: "Chapel",
      notes: "Need prayer team and welcome host coverage.",
    });

    assert.equal(updateResponse.statusCode, 200);
    assert.equal((updateResponse.body as { data: { title: string } }).data.title, "Prayer Night Updated");
  });
});

test("church routes create, update, and respond to assignments", async () => {
  await withIsolatedApiState(async () => {
    const createResponse = await invokeChurchRoute("POST", "/events/sun-9am-service/assignments", {
      roleName: "Usher",
      assigneeUserId: null,
      status: "unfilled",
    });

    assert.equal(createResponse.statusCode, 201);
    const assignmentId = (createResponse.body as { data: { id: string } }).data.id;

    const updateResponse = await invokeChurchRoute(
      "PATCH",
      `/events/sun-9am-service/assignments/${assignmentId}`,
      {
        assigneeUserId: "user-demo-volunteer",
        status: "pending",
      },
    );

    assert.equal(updateResponse.statusCode, 200);
    assert.equal(
      (updateResponse.body as { data: { assigneeUserId: string } }).data.assigneeUserId,
      "user-demo-volunteer",
    );

    const respondResponse = await invokeChurchRoute(
      "POST",
      `/events/sun-9am-service/assignments/${assignmentId}/respond`,
      {
        responderLabel: "Noah Price",
        response: "confirmed",
      },
    );

    assert.equal(respondResponse.statusCode, 201);
    assert.equal(
      (respondResponse.body as { data: { assignment: { status: string } } }).data.assignment.status,
      "confirmed",
    );
  });
});

test("church routes create and update a task", async () => {
  await withIsolatedApiState(async () => {
    const createResponse = await invokeChurchRoute("POST", "/tasks", {
      title: "Call new volunteers",
      description: "Confirm availability for Sunday.",
      eventId: "sun-9am-service",
      dueAt: "2026-03-16T18:00:00.000Z",
    });

    assert.equal(createResponse.statusCode, 201);
    const taskId = (createResponse.body as { data: { id: string } }).data.id;

    const updateResponse = await invokeChurchRoute("PATCH", `/tasks/${taskId}`, {
      title: "Call new volunteers and confirm",
      description: "Confirm availability and note backup options.",
      eventId: "sun-9am-service",
      dueAt: "2026-03-16T19:00:00.000Z",
      status: "blocked",
    });

    assert.equal(updateResponse.statusCode, 200);
    assert.equal((updateResponse.body as { data: { status: string } }).data.status, "blocked");
  });
});

test("church domain routes expose families, groups, care actions, and comments", async () => {
  await withIsolatedApiState(async () => {
    const createFamilyResponse = await invokeChurchRoute("POST", "/families", {
      displayName: "Price Family",
      primaryPersonId: "user-demo-volunteer",
      memberPersonIds: [],
    });

    assert.equal(createFamilyResponse.statusCode, 201);
    const family = (createFamilyResponse.body as {
      data: { displayName: string; id: string; memberPersonIds: string[] };
    }).data;
    assert.equal(family.displayName, "Price Family");
    assert.deepEqual(family.memberPersonIds, ["user-demo-volunteer"]);

    const updateFamilyResponse = await invokeChurchRoute("PATCH", `/families/${family.id}`, {
      displayName: "Price Household",
      primaryPersonId: "user-demo-volunteer",
      memberPersonIds: ["user-demo-volunteer"],
    });

    assert.equal(updateFamilyResponse.statusCode, 200);
    assert.equal(
      (updateFamilyResponse.body as { data: { displayName: string } }).data.displayName,
      "Price Household",
    );

    const createGroupResponse = await invokeChurchRoute("POST", "/groups", {
      name: "Hospitality Prayer Team",
      type: "small_group",
      leaderPersonIds: ["user-ops-pastor"],
      memberPersonIds: ["user-ops-pastor", "user-demo-volunteer"],
      teamId: "hospitality",
    });

    assert.equal(createGroupResponse.statusCode, 201);
    const group = (createGroupResponse.body as {
      data: { id: string; name: string };
    }).data;
    assert.equal(group.name, "Hospitality Prayer Team");

    const getGroupResponse = await invokeChurchRoute("GET", `/groups/${group.id}`);
    assert.equal(getGroupResponse.statusCode, 200);

    const createCommentResponse = await invokeChurchRoute("POST", "/comments", {
      targetType: "group",
      targetId: group.id,
      body: "Check in after the next Sunday service.",
    });

    assert.equal(createCommentResponse.statusCode, 201);
    const comment = (createCommentResponse.body as { data: { id: string; body: string } }).data;
    assert.equal(comment.body, "Check in after the next Sunday service.");

    const updateCommentResponse = await invokeChurchRoute("PATCH", `/comments/${comment.id}`, {
      body: "Check in before the next Sunday service.",
    });
    assert.equal(updateCommentResponse.statusCode, 200);

    const commentsResponse = await invokeChurchRoute("GET", "/comments");
    assert.equal(commentsResponse.statusCode, 200);
    assert.ok(
      (commentsResponse.body as { data: { id: string }[] }).data.some((item) => item.id === comment.id),
    );

    const createServingAliasResponse = await invokeChurchRoute(
      "POST",
      "/events/sun-9am-service/serving/assignments",
      {
        roleName: "Coffee Host",
        assigneeUserId: "user-demo-volunteer",
        status: "pending",
      },
    );

    assert.equal(createServingAliasResponse.statusCode, 201);
    const assignment = (createServingAliasResponse.body as { data: { id: string } }).data;

    const servingResponse = await invokeChurchRoute("GET", "/events/sun-9am-service/serving");
    assert.equal(servingResponse.statusCode, 200);
    assert.ok(
      (servingResponse.body as { data: { id: string }[] }).data.some((item) => item.id === assignment.id),
    );

    const createCareActionResponse = await invokeChurchRoute("POST", "/care-actions", {
      title: "Follow up with Price Family",
      description: "Confirm they are connected to a hospitality lead.",
      eventId: "sun-9am-service",
      dueAt: "2026-03-20T18:00:00.000Z",
    });

    assert.equal(createCareActionResponse.statusCode, 201);
    const careAction = (createCareActionResponse.body as { data: { id: string } }).data;

    const getCareActionResponse = await invokeChurchRoute(
      "GET",
      `/care-actions/${careAction.id}`,
    );
    assert.equal(getCareActionResponse.statusCode, 200);

    const updateCareActionResponse = await invokeChurchRoute(
      "PATCH",
      `/care-actions/${careAction.id}`,
      {
        title: "Follow up with Price Family",
        description: "Confirm they are connected and note next step.",
        eventId: "sun-9am-service",
        dueAt: "2026-03-20T19:00:00.000Z",
        status: "done",
      },
    );

    assert.equal(updateCareActionResponse.statusCode, 200);
    assert.equal(
      (updateCareActionResponse.body as { data: { status: string } }).data.status,
      "done",
    );
  });
});

test("church routes update, test-send, and send a notification draft", async () => {
  await withIsolatedApiState(async () => {
    const updateResponse = await invokeChurchRoute("PATCH", "/notification-drafts/notification-1", {
      audienceLabel: "Hospitality leads",
      summary: "Lobby Host is still open for Sunday.",
      messageSubject: null,
      messageBody: null,
      emailSubject: null,
      emailBody: null,
      smsText: "Lobby Host is still open. Confirm coverage before Saturday night.",
      actionLabel: "Review response page",
      actionUrl: "/respond/assignments/assignment-lobby-host-1",
    });

    assert.equal(updateResponse.statusCode, 200);
    assert.equal(
      (updateResponse.body as { data: { audienceLabel: string } }).data.audienceLabel,
      "Hospitality leads",
    );

    const testSendResponse = await invokeChurchRoute(
      "POST",
      "/notification-drafts/notification-1/test-send",
      {
        actorLabel: "Brandon Admin",
      },
    );

    assert.equal(testSendResponse.statusCode, 201);
    assert.equal(
      (testSendResponse.body as { data: { draft: { status: string }; execution: { status: string } } }).data.draft.status,
      "prepared",
    );
    assert.equal(
      (testSendResponse.body as { data: { draft: { status: string }; execution: { status: string } } }).data.execution.status,
      "tested",
    );

    const sendResponse = await invokeChurchRoute("POST", "/notification-drafts/notification-1/send", {
      actorLabel: "Brandon Admin",
    });

    assert.equal(sendResponse.statusCode, 201);
    assert.equal(
      (sendResponse.body as { data: { draft: { status: string }; execution: { status: string } } }).data.draft.status,
      "sent",
    );
    assert.equal(
      (sendResponse.body as { data: { draft: { status: string }; execution: { status: string } } }).data.execution.status,
      "sent",
    );
  });
});

test("church routes reject invalid church and bad resource references", async () => {
  await withIsolatedApiState(async () => {
    const wrongChurch = await invokeChurchRoute(
      "GET",
      "/events",
      undefined,
      "wrong-church",
    );
    assert.equal(wrongChurch.statusCode, 404);
    assert.deepEqual(wrongChurch.body, {
      error: "church_not_found",
      message: "No mock church found for wrong-church.",
    });

    const invalidEventTeam = await invokeChurchRoute("POST", "/events", {
      title: "Prayer Night",
      teamId: "missing-team",
      startsAt: "2026-03-22T01:00:00.000Z",
      endsAt: "2026-03-22T02:30:00.000Z",
      location: "Chapel",
      notes: "Need prayer team coverage.",
    });
    assert.equal(invalidEventTeam.statusCode, 400);
    assert.deepEqual(invalidEventTeam.body, { error: "invalid_team_reference" });

    const invalidAssignmentPerson = await invokeChurchRoute(
      "POST",
      "/events/sun-9am-service/assignments",
      {
        roleName: "Usher",
        assigneeUserId: "missing-person",
        status: "pending",
      },
    );
    assert.equal(invalidAssignmentPerson.statusCode, 400);
    assert.deepEqual(invalidAssignmentPerson.body, { error: "invalid_person_reference" });

    const invalidTaskEvent = await invokeChurchRoute("POST", "/tasks", {
      title: "Call new volunteers",
      description: "Confirm availability for Sunday.",
      eventId: "missing-event",
      dueAt: "2026-03-16T18:00:00.000Z",
    });
    assert.equal(invalidTaskEvent.statusCode, 400);
    assert.deepEqual(invalidTaskEvent.body, { error: "invalid_event_reference" });
  });
});

test("church routes reject invalid notification transitions and unrespondable assignments", async () => {
  await withIsolatedApiState(async () => {
    const missingDraftTestSend = await invokeChurchRoute(
      "POST",
      "/notification-drafts/missing-draft/test-send",
      {
        actorLabel: "Brandon Admin",
      },
    );
    assert.equal(missingDraftTestSend.statusCode, 404);
    assert.deepEqual(missingDraftTestSend.body, {
      error: "notification_draft_not_found_or_not_sendable",
    });

    const invalidNotificationUpdate = await invokeChurchRoute(
      "PATCH",
      "/notification-drafts/notification-1",
      {
        audienceLabel: "Hospitality leads",
        summary: "Lobby Host is still open for Sunday.",
        messageSubject: null,
        messageBody: null,
        emailSubject: null,
        emailBody: null,
        smsText: null,
        actionLabel: "Review response page",
        actionUrl: "/respond/assignments/assignment-lobby-host-1",
      },
    );
    assert.equal(invalidNotificationUpdate.statusCode, 404);
    assert.deepEqual(invalidNotificationUpdate.body, {
      error: "notification_draft_not_found",
    });

    const sendResponse = await invokeChurchRoute("POST", "/notification-drafts/notification-1/send", {
      actorLabel: "Brandon Admin",
    });
    assert.equal(sendResponse.statusCode, 201);

    const resendResponse = await invokeChurchRoute("POST", "/notification-drafts/notification-1/send", {
      actorLabel: "Brandon Admin",
    });
    assert.equal(resendResponse.statusCode, 404);
    assert.deepEqual(resendResponse.body, {
      error: "notification_draft_not_found_or_not_sendable",
    });

    const createUnfilledAssignment = await invokeChurchRoute("POST", "/events/sun-9am-service/assignments", {
      roleName: "Parking Lead",
      assigneeUserId: null,
      status: "unfilled",
    });
    assert.equal(createUnfilledAssignment.statusCode, 201);
    const assignmentId = (createUnfilledAssignment.body as { data: { id: string } }).data.id;

    const invalidConfirm = await invokeChurchRoute(
      "POST",
      `/events/sun-9am-service/assignments/${assignmentId}/respond`,
      {
        responderLabel: "Noah Price",
        response: "confirmed",
      },
    );
    assert.equal(invalidConfirm.statusCode, 404);
    assert.deepEqual(invalidConfirm.body, {
      error: "assignment_not_found_or_not_respondable",
    });
  });
});
