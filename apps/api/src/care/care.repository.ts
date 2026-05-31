import { Injectable } from "@nestjs/common";

import type {
  Task,
  TaskCreateInput,
  TaskUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  createTaskRecord,
  findTask,
  listTasks,
  updateTaskRecord,
} from "../data/store.js";

/** Persistence contract for care action and follow-up workflows. */
export abstract class CareRepository {
  abstract create(input: TaskCreateInput): Promise<Task | null>;
  abstract find(taskId: string): Promise<Task | null>;
  abstract list(): Promise<Task[]>;
  abstract update(taskId: string, input: TaskUpdateInput): Promise<Task | null>;
}

/** Store-backed care repository for the current mock/Firestore snapshot runtime. */
@Injectable()
export class StoreCareRepository implements CareRepository {
  create(input: TaskCreateInput) {
    return createTaskRecord(input);
  }

  find(taskId: string) {
    return findTask(taskId);
  }

  list() {
    return listTasks();
  }

  update(taskId: string, input: TaskUpdateInput) {
    return updateTaskRecord(taskId, input);
  }
}
