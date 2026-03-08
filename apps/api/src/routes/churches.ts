import { Router } from "express";

import {
  activity,
  assignments,
  churchId as demoChurchId,
  events,
  tasks,
  teams,
} from "../data/mock.js";

export const churchesRouter = Router({ mergeParams: true });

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
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.get("/tasks", (_req, res) => {
  res.json({ data: tasks });
});

churchesRouter.post("/tasks", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
});

churchesRouter.patch("/tasks/:taskId", (_req, res) => {
  res.status(501).json({ error: "not_implemented" });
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
