import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "./church-context.guard.js";
import { ChurchesController } from "./churches.controller.js";

@Module({
  controllers: [ChurchesController],
  providers: [ChurchContextGuard],
})
export class ChurchesModule {}
