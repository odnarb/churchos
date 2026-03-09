import { Router } from "express";

import type { AssignmentRespondInput } from "../../../../packages/shared/src/domain.js";

import {
  getPublicAssignmentResponseWorkspace,
  respondToAssignmentById,
} from "../data/store.js";

export const publicRouter = Router();

function parseAssignmentRespond(body: unknown): AssignmentRespondInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;
  const response = candidate.response;
  const responderLabel =
    typeof candidate.responderLabel === "string" ? candidate.responderLabel.trim() : "";

  if (
    (response !== "confirmed" && response !== "declined") ||
    responderLabel.length === 0
  ) {
    return null;
  }

  return {
    response,
    responderLabel,
  };
}

publicRouter.get("/assignments/:assignmentId", async (req, res) => {
  const workspace = await getPublicAssignmentResponseWorkspace(req.params.assignmentId);

  if (!workspace) {
    res.status(404).json({ error: "assignment_not_found" });
    return;
  }

  res.json({ data: workspace });
});

publicRouter.post("/assignments/:assignmentId/respond", async (req, res) => {
  const input = parseAssignmentRespond(req.body);

  if (!input) {
    res.status(400).json({ error: "invalid_assignment_response" });
    return;
  }

  const result = await respondToAssignmentById(req.params.assignmentId, input);

  if (!result) {
    res.status(404).json({ error: "assignment_not_found_or_not_respondable" });
    return;
  }

  res.status(201).json({ data: result });
});
