import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { GroupsController } from "./groups.controller.js";
import { GroupsRepository, StoreGroupsRepository } from "./groups.repository.js";
import { GroupsService } from "./groups.service.js";

/** Composes the groups-lite domain boundary. */
@Module({
  controllers: [GroupsController],
  exports: [GroupsRepository, GroupsService],
  providers: [
    ChurchContextGuard,
    GroupsService,
    {
      provide: GroupsRepository,
      useClass: StoreGroupsRepository,
    },
  ],
})
export class GroupsModule {}
