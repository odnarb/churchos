import { Global, Module } from "@nestjs/common";

import { DomainEventBus } from "./domain-events.js";

/** Shared API infrastructure providers used by domain modules. */
@Global()
@Module({
  exports: [DomainEventBus],
  providers: [DomainEventBus],
})
export class CommonModule {}
