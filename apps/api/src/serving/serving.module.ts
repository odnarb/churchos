import { Module } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { PeopleModule } from "../people/people.module.js";
import { ServingController } from "./serving.controller.js";
import { ServingRepository, StoreServingRepository } from "./serving.repository.js";
import { ServingService } from "./serving.service.js";

/** Composes the serving-plan domain boundary. */
@Module({
  controllers: [ServingController],
  imports: [PeopleModule],
  exports: [ServingRepository, ServingService],
  providers: [
    ChurchContextGuard,
    ServingService,
    {
      provide: ServingRepository,
      useClass: StoreServingRepository,
    },
  ],
})
export class ServingModule {}
