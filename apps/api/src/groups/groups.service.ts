import { Inject, Injectable } from "@nestjs/common";

import type {
  GroupCreateInput,
  GroupUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { DomainEventBus } from "../common/domain-events.js";
import { badRequest, notFound } from "../httpErrors.js";
import { GroupsRepository } from "./groups.repository.js";

/** Owns groups-lite validation, state transitions, and domain events. */
@Injectable()
export class GroupsService {
  constructor(
    @Inject(GroupsRepository)
    private readonly groupsRepository: GroupsRepository,
    @Inject(DomainEventBus)
    private readonly domainEventBus: DomainEventBus,
  ) {}

  listGroups() {
    return this.groupsRepository.list();
  }

  async getGroup(groupId: string) {
    const group = await this.groupsRepository.find(groupId);

    if (!group) {
      notFound("group_not_found");
    }

    return group;
  }

  async createGroup(input: GroupCreateInput) {
    const group = await this.groupsRepository.create(input);

    if (!group) {
      badRequest("invalid_group_reference");
    }

    this.domainEventBus.publish("group.created", group.churchId, {
      groupId: group.id,
    });

    return group;
  }

  async updateGroup(groupId: string, input: GroupUpdateInput) {
    const group = await this.groupsRepository.update(groupId, input);

    if (!group) {
      notFound("group_not_found");
    }

    this.domainEventBus.publish("group.updated", group.churchId, {
      groupId: group.id,
    });

    return group;
  }
}
