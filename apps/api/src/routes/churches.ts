import { Router } from "express";

import type {
  AssignmentUpdateInput,
  TaskUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  addActivity,
  activity,
  assignments,
  churchId as demoChurchId,
  events,
  tasks,
  teams,
} from "../data/mock.js";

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

churchesRouter.use((req, res, next) => {
  if (req.params.churchId !== demoChurchId) {
    res.status(404).json({
      error: "church_not_found",
      message: `No mock church found for ${req.params.churchId}.`,
    });
    return;
  }

  next();
});

churchesRouter.get("/events", (_req, res) => {
  res.json({ data: events });
});

churchesRouter.post("/events", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.get("/events/:eventId", (req, res) => {
  const event = events.find((item) => item.id === req.params.eventId);

  if (!event) {
    res.status(404).json({ error: "event_not_found" });
    return;
  }

  res.json({ data: event });
});

churchesRouter.patch("/events/:eventId", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.get("/events/:eventId/assignments", (req, res) => {
  res.json({
    data: assignments.filter((item) => item.eventId === req.params.eventId),
  });
});

churchesRouter.post("/events/:eventId/assignments", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.patch("/events/:eventId/assignments/:assignmentId", (_req, res) => {
  const assignment = assignments.find(
    (item) =>
      item.eventId === _req.params.eventId && item.id === _req.params.assignmentId,
  );

  if (!assignment) {
    res.status(404).json({ error: "assignment_not_found" });
    return;
  }

  const update = parseAssignmentUpdate(_req.body);

  if (!update) {
    res.status(400).json({ error: "invalid_assignment_update" });
    return;
  }

  assignment.status = update.status;
  assignment.assigneeUserId = update.assigneeUserId;
  assignment.updatedAt = new Date().toISOString();

  addActivity(
    `${assignment.roleName} updated to ${assignment.status} for ${assignment.eventId}.`,
    "assignment.updated",
  );

  res.json({ data: assignment });
});

churchesRouter.get("/tasks", (_req, res) => {
  res.json({ data: tasks });
});

churchesRouter.post("/tasks", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.patch("/tasks/:taskId", (req, res) => {
  const task = tasks.find((item) => item.id === req.params.taskId);

  if (!task) {
    res.status(404).json({ error: "task_not_found" });
    return;
  }

  const update = parseTaskUpdate(req.body);

  if (!update) {
    res.status(400).json({ error: "invalid_task_update" });
    return;
  }

  task.status = update.status;
  task.updatedAt = new Date().toISOString();

  addActivity(`${task.title} marked ${task.status}.`, "task.updated");

  res.json({ data: task });
});

churchesRouter.get("/teams", (_req, res) => {
  res.json({ data: teams });
});

churchesRouter.post("/teams", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.get("/activity", (_req, res) => {
  res.json({ data: activity });
});
