import { Injectable } from "@nestjs/common";

import type {
  Group,
  GroupCreateInput,
  GroupUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  createGroupRecord,
  findGroup,
  listGroups,
  updateGroupRecord,
} from "../data/store.js";

/** Persistence contract for groups-lite workflows. */
export abstract class GroupsRepository {
  abstract create(input: GroupCreateInput): Promise<Group | null>;
  abstract find(groupId: string): Promise<Group | null>;
  abstract list(): Promise<Group[]>;
  abstract update(groupId: string, input: GroupUpdateInput): Promise<Group | null>;
}

/** Store-backed groups repository for the current mock/Firestore snapshot runtime. */
@Injectable()
export class StoreGroupsRepository implements GroupsRepository {
  create(input: GroupCreateInput) {
    return createGroupRecord(input);
  }

  find(groupId: string) {
    return findGroup(groupId);
  }

  list() {
    return listGroups();
  }

  update(groupId: string, input: GroupUpdateInput) {
    return updateGroupRecord(groupId, input);
  }
}
