import { Module } from "@nestjs/common";

import { ActivityModule } from "../activity/activity.module.js";
import { AuditModule } from "../audit/audit.module.js";
import { CareModule } from "../care/care.module.js";
import { CommentsModule } from "../comments/comments.module.js";
import { EventsModule } from "../events/events.module.js";
import { GroupsModule } from "../groups/groups.module.js";
import { NotificationsModule } from "../notifications/notifications.module.js";
import { PeopleModule } from "../people/people.module.js";
import { ServingModule } from "../serving/serving.module.js";
import { TeamsModule } from "../teams/teams.module.js";
import { ChurchContextGuard } from "./church-context.guard.js";

/** Aggregates the church-scoped domain modules behind the tenant guard. */
@Module({
  imports: [
    ActivityModule,
    AuditModule,
    CareModule,
    CommentsModule,
    EventsModule,
    GroupsModule,
    NotificationsModule,
    PeopleModule,
    ServingModule,
    TeamsModule,
  ],
  providers: [ChurchContextGuard],
})
export class ChurchesModule {}
