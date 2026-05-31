import { Injectable } from "@nestjs/common";

/** A tenant-scoped domain event emitted by workflow services. */
export interface DomainEvent {
  churchId: string;
  name: string;
  occurredAt: string;
  payload: Record<string, unknown>;
}

/** In-process event collector for the current local/domain split phase. */
@Injectable()
export class DomainEventBus {
  private readonly events: DomainEvent[] = [];

  /** Records a domain event for later subscribers or diagnostics. */
  publish(name: string, churchId: string, payload: Record<string, unknown>) {
    this.events.push({
      churchId,
      name,
      occurredAt: new Date().toISOString(),
      payload,
    });
  }

  /** Returns the events emitted during the current process lifetime. */
  list() {
    return [...this.events];
  }
}
