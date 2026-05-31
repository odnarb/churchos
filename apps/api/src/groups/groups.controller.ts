import { Body, Controller, Get, Inject, Param, Patch, Post, UseGuards } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse, parseOrBadRequest } from "../common/http-response.js";
import { parseGroupInput } from "../parseInputs.js";
import { GroupsService } from "./groups.service.js";

/** Routes church-scoped group requests to the groups domain service. */
@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class GroupsController {
  constructor(@Inject(GroupsService) private readonly groupsService: GroupsService) {}

  @Get("groups")
  async groups() {
    return dataResponse(await this.groupsService.listGroups());
  }

  @Post("groups")
  async createGroup(@Body() body: unknown) {
    const input = parseOrBadRequest(body, parseGroupInput, "invalid_group_create");

    return dataResponse(await this.groupsService.createGroup(input));
  }

  @Get("groups/:groupId")
  async group(@Param("groupId") groupId: string) {
    return dataResponse(await this.groupsService.getGroup(groupId));
  }

  @Patch("groups/:groupId")
  async updateGroup(@Param("groupId") groupId: string, @Body() body: unknown) {
    const input = parseOrBadRequest(body, parseGroupInput, "invalid_group_update");

    return dataResponse(await this.groupsService.updateGroup(groupId, input));
  }
}
