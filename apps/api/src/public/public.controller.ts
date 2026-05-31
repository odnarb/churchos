import { Body, Controller, Get, Param, Post } from "@nestjs/common";

import {
  getPublicAssignmentResponseWorkspace,
  respondToAssignmentById,
} from "../data/store.js";
import { badRequest, notFound } from "../httpErrors.js";
import { parseAssignmentRespond } from "../parseInputs.js";

@Controller("public")
export class PublicController {
  @Get("assignments/:assignmentId")
  async assignment(@Param("assignmentId") assignmentId: string) {
    const workspace = await getPublicAssignmentResponseWorkspace(assignmentId);

    if (!workspace) {
      notFound("assignment_not_found");
    }

    return { data: workspace };
  }

  @Post("assignments/:assignmentId/respond")
  async respond(
    @Param("assignmentId") assignmentId: string,
    @Body() body: unknown,
  ) {
    const input = parseAssignmentRespond(body);

    if (!input) {
      badRequest("invalid_assignment_response");
    }

    const result = await respondToAssignmentById(assignmentId, input);

    if (!result) {
      notFound("assignment_not_found_or_not_respondable");
    }

    return { data: result };
  }
}
