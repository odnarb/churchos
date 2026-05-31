import { Injectable } from "@nestjs/common";

import type {
  Team,
  TeamCreateInput,
  TeamUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  createTeamRecord,
  listTeams,
  updateTeamRecord,
} from "../data/store.js";

/** Persistence contract for team and ministry workflows. */
export abstract class TeamsRepository {
  abstract create(input: TeamCreateInput): Promise<Team>;
  abstract list(): Promise<Team[]>;
  abstract update(teamId: string, input: TeamUpdateInput): Promise<Team | null>;
}

/** Store-backed team repository for the current mock/Firestore snapshot runtime. */
@Injectable()
export class StoreTeamsRepository implements TeamsRepository {
  create(input: TeamCreateInput) {
    return createTeamRecord(input);
  }

  list() {
    return listTeams();
  }

  update(teamId: string, input: TeamUpdateInput) {
    return updateTeamRecord(teamId, input);
  }
}
