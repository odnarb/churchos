import { Injectable } from "@nestjs/common";

import type {
  Comment,
  CommentCreateInput,
  CommentUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import {
  createCommentRecord,
  listComments,
  updateCommentRecord,
} from "../data/store.js";

/** Optional filters for contextual comment reads. */
export interface CommentFilters {
  targetId?: string;
  targetType?: Comment["targetType"];
}

/** Persistence contract for contextual comment workflows. */
export abstract class CommentsRepository {
  abstract create(input: CommentCreateInput): Promise<Comment | null>;
  abstract list(filters?: CommentFilters): Promise<Comment[]>;
  abstract update(commentId: string, input: CommentUpdateInput): Promise<Comment | null>;
}

/** Store-backed comments repository for the current mock/Firestore snapshot runtime. */
@Injectable()
export class StoreCommentsRepository implements CommentsRepository {
  create(input: CommentCreateInput) {
    return createCommentRecord(input);
  }

  list(filters: CommentFilters = {}) {
    return listComments(filters);
  }

  update(commentId: string, input: CommentUpdateInput) {
    return updateCommentRecord(commentId, input);
  }
}
