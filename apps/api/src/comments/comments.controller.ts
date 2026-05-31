import { Body, Controller, Get, Inject, Patch, Post, Query, Param, UseGuards } from "@nestjs/common";

import type { Comment } from "../../../../packages/shared/src/domain.js";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse, parseOrBadRequest } from "../common/http-response.js";
import { parseCommentCreate, parseCommentUpdate } from "../parseInputs.js";
import { CommentsService } from "./comments.service.js";

const commentTargetTypes = [
  "event",
  "assignment",
  "care_action",
  "person",
  "group",
] as const satisfies readonly Comment["targetType"][];

/** Routes contextual comment requests to the comments domain service. */
@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class CommentsController {
  constructor(@Inject(CommentsService) private readonly commentsService: CommentsService) {}

  @Get("comments")
  async comments(
    @Query("targetType") targetType: string | undefined,
    @Query("targetId") targetId: string | undefined,
  ) {
    const filters: {
      targetId?: string;
      targetType?: Comment["targetType"];
    } = {};
    const normalizedTargetType =
      typeof targetType === "string" && commentTargetTypes.includes(targetType as Comment["targetType"])
        ? targetType as Comment["targetType"]
        : undefined;
    const normalizedTargetId =
      typeof targetId === "string" && targetId.trim().length > 0
        ? targetId.trim()
        : undefined;

    if (normalizedTargetType) {
      filters.targetType = normalizedTargetType;
    }

    if (normalizedTargetId) {
      filters.targetId = normalizedTargetId;
    }

    return dataResponse(await this.commentsService.listComments(filters));
  }

  @Post("comments")
  async createComment(@Body() body: unknown) {
    const input = parseOrBadRequest(body, parseCommentCreate, "invalid_comment_create");

    return dataResponse(await this.commentsService.createComment(input));
  }

  @Patch("comments/:commentId")
  async updateComment(@Param("commentId") commentId: string, @Body() body: unknown) {
    const input = parseOrBadRequest(body, parseCommentUpdate, "invalid_comment_update");

    return dataResponse(await this.commentsService.updateComment(commentId, input));
  }
}
