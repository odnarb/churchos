import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { ActivityController } from "./activity.controller.js";
import { ActivityRepository, StoreActivityRepository } from "./activity.repository.js";
import { ActivityService } from "./activity.service.js";

/** Composes the activity feed domain boundary. */
@Module({
  controllers: [ActivityController],
  exports: [ActivityRepository, ActivityService],
  providers: [
    ChurchContextGuard,
    ActivityService,
    {
      provide: ActivityRepository,
      useClass: StoreActivityRepository,
    },
  ],
})
export class ActivityModule {}
