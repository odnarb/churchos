import { Router } from "express";

import type {
  EarlyAccessLead,
  EarlyAccessLeadInput,
} from "../../../../packages/shared/src/domain.js";

const leads: EarlyAccessLead[] = [];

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

earlyAccessRouter.post("/", (req, res) => {
  const lead = parseEarlyAccessLead(req.body);

  if (!lead) {
    res.status(400).json({
      error: "invalid_early_access_payload",
      message: "All early access fields are required.",
    });
    return;
  }

  const createdLead: EarlyAccessLead = {
    id: `lead-${leads.length + 1}`,
    createdAt: new Date().toISOString(),
    source: "landing-page",
    ...lead,
  };

  leads.push(createdLead);

  res.status(201).json({
    data: createdLead,
  });
});

earlyAccessRouter.get("/", (_req, res) => {
  res.json({
    data: leads,
  });
});
