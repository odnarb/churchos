import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { EventsController } from "./events.controller.js";
import { EventsRepository, StoreEventsRepository } from "./events.repository.js";
import { EventsService } from "./events.service.js";

/** Composes the event domain boundary. */
@Module({
  controllers: [EventsController],
  exports: [EventsRepository, EventsService],
  providers: [
    ChurchContextGuard,
    EventsService,
    {
      provide: EventsRepository,
      useClass: StoreEventsRepository,
    },
  ],
})
export class EventsModule {}
