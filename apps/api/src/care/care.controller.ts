import { Body, Controller, Get, Inject, Param, Patch, Post, UseGuards } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse, parseOrBadRequest } from "../common/http-response.js";
import { parseTaskCreate, parseTaskUpdate } from "../parseInputs.js";
import { CareService } from "./care.service.js";

/** Routes task and care-action requests to the care domain service. */
@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class CareController {
  constructor(@Inject(CareService) private readonly careService: CareService) {}

  @Get("tasks")
  async tasks() {
    return dataResponse(await this.careService.listCareActions());
  }

  @Post("tasks")
  async createTask(@Body() body: unknown) {
    return this.createCareAction(body, "invalid_task_create");
  }

  @Patch("tasks/:taskId")
  async updateTask(@Param("taskId") taskId: string, @Body() body: unknown) {
    return this.updateCareAction(taskId, body, "invalid_task_update");
  }

  @Get("care-actions")
  async careActions() {
    return dataResponse(await this.careService.listCareActions());
  }

  @Post("care-actions")
  async createCareActionRoute(@Body() body: unknown) {
    return this.createCareAction(body, "invalid_care_action_create");
  }

  @Get("care-actions/:careActionId")
  async careAction(@Param("careActionId") careActionId: string) {
    return dataResponse(await this.careService.getCareAction(careActionId));
  }

  @Patch("care-actions/:careActionId")
  async updateCareActionRoute(
    @Param("careActionId") careActionId: string,
    @Body() body: unknown,
  ) {
    return this.updateCareAction(careActionId, body, "invalid_care_action_update");
  }

  private async createCareAction(body: unknown, invalidCode: string) {
    const input = parseOrBadRequest(body, parseTaskCreate, invalidCode);

    return dataResponse(await this.careService.createCareAction(input));
  }

  private async updateCareAction(
    careActionId: string,
    body: unknown,
    invalidCode: string,
  ) {
    const input = parseOrBadRequest(body, parseTaskUpdate, invalidCode);

    return dataResponse(await this.careService.updateCareAction(careActionId, input));
  }
}
