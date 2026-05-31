import { Inject, Injectable } from "@nestjs/common";

import { ActivityRepository } from "./activity.repository.js";

/** Owns activity feed read behavior. */
@Injectable()
export class ActivityService {
  constructor(@Inject(ActivityRepository) private readonly activityRepository: ActivityRepository) {}

  listActivity() {
    return this.activityRepository.list();
  }
}
