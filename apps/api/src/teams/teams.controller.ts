import { Body, Controller, Get, Inject, Param, Patch, Post, UseGuards } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse, parseOrBadRequest } from "../common/http-response.js";
import { parseTeamInput } from "../parseInputs.js";
import { TeamsService } from "./teams.service.js";

/** Routes church-scoped team requests to the team domain service. */
@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class TeamsController {
  constructor(@Inject(TeamsService) private readonly teamsService: TeamsService) {}

  @Get("teams")
  async teams() {
    return dataResponse(await this.teamsService.listTeams());
  }

  @Post("teams")
  async createTeam(@Body() body: unknown) {
    const input = parseOrBadRequest(body, parseTeamInput, "invalid_team_create");

    return dataResponse(await this.teamsService.createTeam(input));
  }

  @Patch("teams/:teamId")
  async updateTeam(@Param("teamId") teamId: string, @Body() body: unknown) {
    const input = parseOrBadRequest(body, parseTeamInput, "invalid_team_update");

    return dataResponse(await this.teamsService.updateTeam(teamId, input));
  }
}
