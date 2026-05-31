import { Injectable } from "@nestjs/common";

import type { ActivityItem } from "../../../../packages/shared/src/domain.js";

import { listActivity } from "../data/store.js";

/** Persistence contract for activity feed reads. */
export abstract class ActivityRepository {
  abstract list(): Promise<ActivityItem[]>;
}

/** Store-backed activity repository for the current mock/Firestore snapshot runtime. */
@Injectable()
export class StoreActivityRepository implements ActivityRepository {
  list() {
    return listActivity();
  }
}
