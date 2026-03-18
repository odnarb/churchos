import { Controller, Get, NotFoundException, Param, UseGuards } from '@nestjs/common';
import { ChurchMembershipGuard } from '../auth/church-membership.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { TeamsService } from './teams.service';

@UseGuards(JwtAuthGuard, ChurchMembershipGuard)
@Controller('churches/:churchId/teams')
export class ChurchTeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Get()
  listTeams(@Param('churchId') churchId: string) {
    return {
      items: this.teamsService.listTeamsByChurch(churchId),
    };
  }

  @Get(':teamId')
  getTeamById(@Param('churchId') churchId: string, @Param('teamId') teamId: string) {
    const team = this.teamsService.getTeamByChurchAndId(churchId, teamId);

    if (!team) {
      throw new NotFoundException(`Team ${teamId} was not found for church ${churchId}`);
    }

    return team;
  }
}
