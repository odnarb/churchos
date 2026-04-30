import { Module } from "@nestjs/common";

import { AuthModule } from "./auth/auth.module.js";
import { ChurchesModule } from "./churches/churches.module.js";
import { EarlyAccessModule } from "./early-access/early-access.module.js";
import { HealthController } from "./health.controller.js";
import { PublicModule } from "./public/public.module.js";

@Module({
  controllers: [HealthController],
  imports: [
    AuthModule,
    ChurchesModule,
    EarlyAccessModule,
    PublicModule,
  ],
})
export class AppModule {}
