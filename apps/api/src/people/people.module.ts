import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { TeamsModule } from "../teams/teams.module.js";
import { PeopleController } from "./people.controller.js";
import { PeopleRepository, StorePeopleRepository } from "./people.repository.js";
import { PeopleService } from "./people.service.js";

/** Composes the people and families domain boundary. */
@Module({
  controllers: [PeopleController],
  imports: [TeamsModule],
  exports: [PeopleRepository, PeopleService],
  providers: [
    ChurchContextGuard,
    PeopleService,
    {
      provide: PeopleRepository,
      useClass: StorePeopleRepository,
    },
  ],
})
export class PeopleModule {}
