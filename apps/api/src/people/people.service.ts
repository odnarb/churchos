import { Inject, Injectable } from "@nestjs/common";

import type {
  FamilyCreateInput,
  FamilyUpdateInput,
  PersonCreateInput,
  PersonUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { DomainEventBus } from "../common/domain-events.js";
import { badRequest, notFound } from "../httpErrors.js";
import { TeamsRepository } from "../teams/teams.repository.js";
import { PeopleRepository } from "./people.repository.js";

/** Owns people/family validation, state transitions, and domain events. */
@Injectable()
export class PeopleService {
  constructor(
    @Inject(PeopleRepository)
    private readonly peopleRepository: PeopleRepository,
    @Inject(TeamsRepository)
    private readonly teamsRepository: TeamsRepository,
    @Inject(DomainEventBus)
    private readonly domainEventBus: DomainEventBus,
  ) {}

  listPeople() {
    return this.peopleRepository.list();
  }

  async createPerson(input: PersonCreateInput) {
    await this.ensureTeamReferences(input.teamIds);
    const person = await this.peopleRepository.create(input);

    if (!person) {
      badRequest("invalid_person_create");
    }

    this.domainEventBus.publish("person.created", person.churchId, {
      personId: person.id,
    });

    return person;
  }

  async updatePerson(personId: string, input: PersonUpdateInput) {
    await this.ensureTeamReferences(input.teamIds);
    const person = await this.peopleRepository.update(personId, input);

    if (!person) {
      notFound("person_not_found");
    }

    this.domainEventBus.publish("person.updated", person.churchId, {
      personId: person.id,
    });

    return person;
  }

  listFamilies() {
    return this.peopleRepository.listFamilies();
  }

  async getFamily(familyId: string) {
    const family = await this.peopleRepository.findFamily(familyId);

    if (!family) {
      notFound("family_not_found");
    }

    return family;
  }

  async createFamily(input: FamilyCreateInput) {
    const family = await this.peopleRepository.createFamily(input);

    if (!family) {
      badRequest("invalid_person_reference");
    }

    this.domainEventBus.publish("family.created", family.churchId, {
      familyId: family.id,
    });

    return family;
  }

  async updateFamily(familyId: string, input: FamilyUpdateInput) {
    const family = await this.peopleRepository.updateFamily(familyId, input);

    if (!family) {
      notFound("family_not_found");
    }

    this.domainEventBus.publish("family.updated", family.churchId, {
      familyId: family.id,
    });

    return family;
  }

  private async ensureTeamReferences(teamIds: string[]) {
    const existingTeamIds = new Set((await this.teamsRepository.list()).map((team) => team.id));

    if (!teamIds.every((teamId) => existingTeamIds.has(teamId))) {
      badRequest("invalid_team_reference");
    }
  }
}
