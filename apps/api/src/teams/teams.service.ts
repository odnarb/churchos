import { Inject, Injectable } from "@nestjs/common";

import type {
  TeamCreateInput,
  TeamUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { DomainEventBus } from "../common/domain-events.js";
import { notFound } from "../httpErrors.js";
import { TeamsRepository } from "./teams.repository.js";

/** Owns team workflow validation, state transitions, and domain events. */
@Injectable()
export class TeamsService {
  constructor(
    @Inject(TeamsRepository)
    private readonly teamsRepository: TeamsRepository,
    @Inject(DomainEventBus)
    private readonly domainEventBus: DomainEventBus,
  ) {}

  listTeams() {
    return this.teamsRepository.list();
  }

  async createTeam(input: TeamCreateInput) {
    const team = await this.teamsRepository.create(input);

    this.domainEventBus.publish("team.created", team.churchId, {
      teamId: team.id,
    });

    return team;
  }

  async updateTeam(teamId: string, input: TeamUpdateInput) {
    const team = await this.teamsRepository.update(teamId, input);

    if (!team) {
      notFound("team_not_found");
    }

    this.domainEventBus.publish("team.updated", team.churchId, {
      teamId: team.id,
    });

    return team;
  }
}
