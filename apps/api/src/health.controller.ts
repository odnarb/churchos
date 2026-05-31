import { Controller, Get } from "@nestjs/common";

import { getDataStoreStatus } from "./data/storage.js";

@Controller()
export class HealthController {
  @Get("health")
  async health() {
    return {
      status: "ok",
      service: "churchos-api",
      storage: await getDataStoreStatus(),
    };
  }
}
