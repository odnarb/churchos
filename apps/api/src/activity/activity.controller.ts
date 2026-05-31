import { Controller, Get, Inject, UseGuards } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse } from "../common/http-response.js";
import { ActivityService } from "./activity.service.js";

/** Routes church-scoped activity feed reads to the activity domain service. */
@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class ActivityController {
  constructor(@Inject(ActivityService) private readonly activityService: ActivityService) {}

  @Get("activity")
  async activity() {
    return dataResponse(await this.activityService.listActivity());
  }
}
