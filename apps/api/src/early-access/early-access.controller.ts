import { Body, Controller, Get, Post } from "@nestjs/common";

import {
  createEarlyAccessLeadRecord,
  listEarlyAccessLeads,
} from "../data/store.js";
import { badRequest } from "../httpErrors.js";
import { parseEarlyAccessLead } from "../parseInputs.js";

@Controller("early-access")
export class EarlyAccessController {
  @Post()
  async create(@Body() body: unknown) {
    const lead = parseEarlyAccessLead(body);

    if (!lead) {
      badRequest("invalid_early_access_payload", "All early access fields are required.");
    }

    return {
      data: await createEarlyAccessLeadRecord(lead),
    };
  }

  @Get()
  async list() {
    return {
      data: await listEarlyAccessLeads(),
    };
  }
}
