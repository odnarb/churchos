import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { CommentsController } from "./comments.controller.js";
import { CommentsRepository, StoreCommentsRepository } from "./comments.repository.js";
import { CommentsService } from "./comments.service.js";

/** Composes the contextual comments domain boundary. */
@Module({
  controllers: [CommentsController],
  exports: [CommentsRepository, CommentsService],
  providers: [
    ChurchContextGuard,
    CommentsService,
    {
      provide: CommentsRepository,
      useClass: StoreCommentsRepository,
    },
  ],
})
export class CommentsModule {}
