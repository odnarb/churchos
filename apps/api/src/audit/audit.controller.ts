import { Controller, Get, Inject, Param, Req, UseGuards } from "@nestjs/common";

import type { OperatorSession } from "../auth/demoAccounts.js";
import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse } from "../common/http-response.js";
import { forbidden } from "../httpErrors.js";
import { AuditService } from "./audit.service.js";

interface AuditRequest {
  operatorSession?: OperatorSession;
}

@Controller("churches/:churchId/audit-log")
@UseGuards(ChurchContextGuard)
export class AuditController {
  constructor(@Inject(AuditService) private readonly auditService: AuditService) {}

  @Get()
  async listAuditLog(
    @Param("churchId") churchId: string,
    @Req() request: AuditRequest,
  ) {
    const role = request.operatorSession?.role;

    if (role !== "owner" && role !== "admin") {
      forbidden("audit_forbidden", "Only owners and admins may view the audit log.");
    }

    return dataResponse(await this.auditService.listForChurch(churchId));
  }
}
