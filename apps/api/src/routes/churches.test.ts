import assert from "node:assert/strict";
import test from "node:test";

import { churchesRouter } from "./churches.js";
import { invokeRouter } from "../testRouter.js";
import { withIsolatedApiState } from "../testSupport.js";

const churchId = "grace-community";

async function invokeChurchRoute(
  method: string,
  url: string,
  body?: unknown,
) {
  return invokeRouter(churchesRouter, {
    body,
    method,
    params: {
      churchId,
    },
    url,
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
