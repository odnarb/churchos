import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { AuditController } from "./audit.controller.js";
import { AuditRepository, StoreAuditRepository } from "./audit.repository.js";
import { AuditService } from "./audit.service.js";

@Module({
  controllers: [AuditController],
  exports: [AuditRepository, AuditService],
  providers: [
    ChurchContextGuard,
    AuditService,
    {
      provide: AuditRepository,
      useClass: StoreAuditRepository,
    },
  ],
})
export class AuditModule {}
