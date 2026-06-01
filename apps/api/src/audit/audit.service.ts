import { Inject, Injectable } from "@nestjs/common";

import type { OperatorSession } from "../auth/demoAccounts.js";
import { getChurchId } from "../data/store.js";
import { AuditRepository, type AuditLogInput } from "./audit.repository.js";

@Injectable()
export class AuditService {
  constructor(
    @Inject(AuditRepository)
    private readonly auditRepository: AuditRepository,
  ) {}

  async record(input: Omit<AuditLogInput, "churchId"> & { churchId?: string }) {
    const churchId = input.churchId ?? (await getChurchId());

    return this.auditRepository.append({
      ...input,
      churchId,
    });
  }

  async recordForSession(
    type: string,
    outcome: AuditLogInput["outcome"],
    session: OperatorSession,
    options: Pick<AuditLogInput, "reason" | "metadata"> = {},
  ) {
    const input: Omit<AuditLogInput, "churchId"> = {
      type,
      outcome,
      actorEmail: session.email,
      actorPersonId: session.personId,
      actorRole: session.role,
    };

    if (options.reason !== undefined) {
      input.reason = options.reason;
    }

    if (options.metadata !== undefined) {
      input.metadata = options.metadata;
    }

    return this.record(input);
  }

  async listForChurch(churchId: string) {
    return this.auditRepository.listForChurch(churchId);
  }
}
