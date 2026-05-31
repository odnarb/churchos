import { Inject, Injectable } from "@nestjs/common";

import type {
  Comment,
  CommentCreateInput,
  CommentUpdateInput,
} from "../../../../packages/shared/src/domain.js";

import { DomainEventBus } from "../common/domain-events.js";
import { badRequest, notFound } from "../httpErrors.js";
import { CommentsRepository } from "./comments.repository.js";

/** Owns contextual comment validation, state transitions, and domain events. */
@Injectable()
export class CommentsService {
  constructor(
    @Inject(CommentsRepository)
    private readonly commentsRepository: CommentsRepository,
    @Inject(DomainEventBus)
    private readonly domainEventBus: DomainEventBus,
  ) {}

  listComments(filters: {
    targetId?: string;
    targetType?: Comment["targetType"];
  }) {
    return this.commentsRepository.list(filters);
  }

  async createComment(input: CommentCreateInput) {
    const comment = await this.commentsRepository.create(input);

    if (!comment) {
      badRequest("invalid_comment_target");
    }

    this.domainEventBus.publish("comment.created", comment.churchId, {
      commentId: comment.id,
      targetId: comment.targetId,
      targetType: comment.targetType,
    });

    return comment;
  }

  async updateComment(commentId: string, input: CommentUpdateInput) {
    const comment = await this.commentsRepository.update(commentId, input);

    if (!comment) {
      notFound("comment_not_found");
    }

    this.domainEventBus.publish("comment.updated", comment.churchId, {
      commentId: comment.id,
      targetId: comment.targetId,
      targetType: comment.targetType,
    });

    return comment;
  }
}
