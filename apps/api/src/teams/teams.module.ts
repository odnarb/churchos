import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { TeamsController } from "./teams.controller.js";
import { StoreTeamsRepository, TeamsRepository } from "./teams.repository.js";
import { TeamsService } from "./teams.service.js";

/** Composes the team domain boundary. */
@Module({
  controllers: [TeamsController],
  exports: [TeamsRepository, TeamsService],
  providers: [
    ChurchContextGuard,
    TeamsService,
    {
      provide: TeamsRepository,
      useClass: StoreTeamsRepository,
    },
  ],
})
export class TeamsModule {}
