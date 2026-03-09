import { Router } from "express";

import type {
  EarlyAccessLeadInput,
} from "../../../../packages/shared/src/domain.js";

import {
  createEarlyAccessLeadRecord,
  listEarlyAccessLeads,
} from "../data/store.js";

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function parseEarlyAccessLead(body: unknown): EarlyAccessLeadInput | null {
  if (!body || typeof body !== "object") {
    return null;
  }

  const candidate = body as Record<string, unknown>;

  if (
    !isNonEmptyString(candidate.name) ||
    !isNonEmptyString(candidate.churchName) ||
    !isNonEmptyString(candidate.role) ||
    !isNonEmptyString(candidate.email) ||
    !isNonEmptyString(candidate.churchSizeRange) ||
    !isNonEmptyString(candidate.biggestPain)
  ) {
    return null;
  }

  return {
    name: candidate.name.trim(),
    churchName: candidate.churchName.trim(),
    role: candidate.role.trim(),
    email: candidate.email.trim().toLowerCase(),
    churchSizeRange: candidate.churchSizeRange.trim(),
    biggestPain: candidate.biggestPain.trim(),
  };
}

export const earlyAccessRouter = Router();

earlyAccessRouter.post("/", async (req, res) => {
  const lead = parseEarlyAccessLead(req.body);

  if (!lead) {
    res.status(400).json({
      error: "invalid_early_access_payload",
      message: "All early access fields are required.",
    });
    return;
  }

  const createdLead = await createEarlyAccessLeadRecord(lead);

  res.status(201).json({
    data: createdLead,
  });
});

earlyAccessRouter.get("/", async (_req, res) => {
  res.json({
    data: await listEarlyAccessLeads(),
  });
});
