import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { NotificationsController } from "./notifications.controller.js";
import {
  NotificationsRepository,
  StoreNotificationsRepository,
} from "./notifications.repository.js";
import { NotificationsService } from "./notifications.service.js";

/** Composes the notifications domain boundary. */
@Module({
  controllers: [NotificationsController],
  exports: [NotificationsRepository, NotificationsService],
  providers: [
    ChurchContextGuard,
    NotificationsService,
    {
      provide: NotificationsRepository,
      useClass: StoreNotificationsRepository,
    },
  ],
})
export class NotificationsModule {}
