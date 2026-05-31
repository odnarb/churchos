import { Module } from "@nestjs/common";

import { AuthModule } from "./auth/auth.module.js";
import { ChurchesModule } from "./churches/churches.module.js";
import { CommonModule } from "./common/common.module.js";
import { EarlyAccessModule } from "./early-access/early-access.module.js";
import { HealthController } from "./health.controller.js";
import { PublicModule } from "./public/public.module.js";

/** Root Nest module for the ChurchOS API. */
@Module({
  controllers: [HealthController],
  imports: [
    CommonModule,
    AuthModule,
    ChurchesModule,
    EarlyAccessModule,
    PublicModule,
  ],
})
export class AppModule {}
