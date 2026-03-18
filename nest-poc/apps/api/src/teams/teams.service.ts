import { Injectable } from '@nestjs/common';
import { TeamsRepository } from './teams.repository';
import type { TeamDetail, TeamSummary } from './teams.types';

@Injectable()
export class TeamsService {
  constructor(private readonly teamsRepository: TeamsRepository) {}

  listTeamsByChurch(churchId: string): TeamSummary[] {
    return this.teamsRepository.findAllByChurchId(churchId).map(({ id, name, description }) => ({
      id,
      name,
      description,
    }));
  }

  getTeamByChurchAndId(churchId: string, teamId: string): TeamDetail | undefined {
    const team = this.teamsRepository.findByChurchIdAndId(churchId, teamId);

    if (!team) {
      return undefined;
    }

    return {
      id: team.id,
      name: team.name,
      description: team.description,
      churchId: team.churchId,
      leaderId: team.leaderId,
    };
  }
}
