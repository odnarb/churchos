import { Injectable } from "@nestjs/common";

import type {
  Family,
  FamilyCreateInput,
  FamilyUpdateInput,
  Person,
  PersonCreateInput,
  PersonUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  createFamilyRecord,
  createPersonRecord,
  findFamily,
  listFamilies,
  listPeople,
  updateFamilyRecord,
  updatePersonRecord,
} from "../data/store.js";

/** Persistence contract for people and family visibility workflows. */
export abstract class PeopleRepository {
  abstract create(input: PersonCreateInput): Promise<Person | null>;
  abstract createFamily(input: FamilyCreateInput): Promise<Family | null>;
  abstract findFamily(familyId: string): Promise<Family | null>;
  abstract list(): Promise<Person[]>;
  abstract listFamilies(): Promise<Family[]>;
  abstract update(personId: string, input: PersonUpdateInput): Promise<Person | null>;
  abstract updateFamily(familyId: string, input: FamilyUpdateInput): Promise<Family | null>;
}

/** Store-backed people repository for the current mock/Firestore snapshot runtime. */
@Injectable()
export class StorePeopleRepository implements PeopleRepository {
  create(input: PersonCreateInput) {
    return createPersonRecord(input);
  }

  createFamily(input: FamilyCreateInput) {
    return createFamilyRecord(input);
  }

  findFamily(familyId: string) {
    return findFamily(familyId);
  }

  list() {
    return listPeople();
  }

  listFamilies() {
    return listFamilies();
  }

  update(personId: string, input: PersonUpdateInput) {
    return updatePersonRecord(personId, input);
  }

  updateFamily(familyId: string, input: FamilyUpdateInput) {
    return updateFamilyRecord(familyId, input);
  }
}
