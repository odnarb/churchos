import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { EventsModule } from "../events/events.module.js";
import { CareController } from "./care.controller.js";
import { CareRepository, StoreCareRepository } from "./care.repository.js";
import { CareService } from "./care.service.js";

/** Composes the care and follow-up domain boundary. */
@Module({
  controllers: [CareController],
  imports: [EventsModule],
  exports: [CareRepository, CareService],
  providers: [
    ChurchContextGuard,
    CareService,
    {
      provide: CareRepository,
      useClass: StoreCareRepository,
    },
  ],
})
export class CareModule {}
