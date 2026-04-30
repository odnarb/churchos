import { Module } from "@nestjs/common";

import { EarlyAccessController } from "./early-access.controller.js";

@Module({
  controllers: [EarlyAccessController],
})
export class EarlyAccessModule {}
