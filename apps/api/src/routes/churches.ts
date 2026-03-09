import { Router } from "express";

import type {
  AssignmentUpdateInput,
  TaskUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  findEvent,
  getChurchId,
  listActivity,
  listAssignmentsForEvent,
  listEvents,
  listTasks,
  listTeams,
  updateAssignmentRecord,
  updateTaskRecord,
} from "../data/store.js";

export const churchesRouter = Router({ mergeParams: true });

function parseAssignmentUpdate(body: unknown): AssignmentUpdateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const status = candidate.status;
  const assigneeUserId = candidate.assigneeUserId;

  if (
    (status !== "pending" && status !== "confirmed" && status !== "unfilled") ||
    (assigneeUserId !== null && typeof assigneeUserId !== "string")
  ) {
    return null;
  }

  return {
    status,
    assigneeUserId,
  };
}

function parseTaskUpdate(body: unknown): TaskUpdateInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const status = candidate.status;

  if (status !== "open" && status !== "blocked" && status !== "done") {
    return null;
  }

  return { status };
}

churchesRouter.use(async (req, res, next) => {
  if (req.params.churchId !== (await getChurchId())) {
    res.status(404).json({
      error: "church_not_found",
      message: `No mock church found for ${req.params.churchId}.`,
    });
    return;
  }

  next();
});

churchesRouter.get("/events", async (_req, res) => {
  res.json({ data: await listEvents() });
});

churchesRouter.post("/events", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.get("/events/:eventId", async (req, res) => {
  const event = await findEvent(req.params.eventId);

  if (!event) {
    res.status(404).json({ error: "event_not_found" });
    return;
  }

  res.json({ data: event });
});

churchesRouter.patch("/events/:eventId", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.get("/events/:eventId/assignments", async (req, res) => {
  res.json({
    data: await listAssignmentsForEvent(req.params.eventId),
  });
});

churchesRouter.post("/events/:eventId/assignments", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.patch("/events/:eventId/assignments/:assignmentId", async (req, res) => {
  const update = parseAssignmentUpdate(req.body);

  if (!update) {
    res.status(400).json({ error: "invalid_assignment_update" });
    return;
  }

  const assignment = await updateAssignmentRecord(
    req.params.eventId,
    req.params.assignmentId,
    update,
  );

  if (!assignment) {
    res.status(404).json({ error: "assignment_not_found" });
    return;
  }

  res.json({ data: assignment });
});

churchesRouter.get("/tasks", async (_req, res) => {
  res.json({ data: await listTasks() });
});

churchesRouter.post("/tasks", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.patch("/tasks/:taskId", async (req, res) => {
  const update = parseTaskUpdate(req.body);

  if (!update) {
    res.status(400).json({ error: "invalid_task_update" });
    return;
  }

  const task = await updateTaskRecord(req.params.taskId, update);

  if (!task) {
    res.status(404).json({ error: "task_not_found" });
    return;
  }

  res.json({ data: task });
});

churchesRouter.get("/teams", async (_req, res) => {
  res.json({ data: await listTeams() });
});

churchesRouter.post("/teams", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.get("/activity", async (_req, res) => {
  res.json({ data: await listActivity() });
});
