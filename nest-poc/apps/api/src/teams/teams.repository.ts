import { Injectable } from '@nestjs/common';
import { mockTeams } from './teams.mock';
import type { TeamRecord } from './teams.types';

@Injectable()
export class TeamsRepository {
  findAllByChurchId(churchId: string): TeamRecord[] {
    return mockTeams.filter((team) => team.churchId === churchId);
  }

  findByChurchIdAndId(churchId: string, teamId: string): TeamRecord | undefined {
    return mockTeams.find((team) => team.churchId === churchId && team.id === teamId);
  }
}
