import { Injectable } from '@nestjs/common';
import { mockEvents } from './events.mock';
import type { EventDetail } from './events.types';

@Injectable()
export class EventsRepository {
  findAll(): EventDetail[] {
    return mockEvents;
  }

  findAllByChurchId(churchId: string): EventDetail[] {
    return mockEvents.filter((event) => event.churchId === churchId);
  }

  findById(eventId: string): EventDetail | undefined {
    return mockEvents.find((event) => event.id === eventId);
  }

  findByChurchIdAndId(churchId: string, eventId: string): EventDetail | undefined {
    return mockEvents.find((event) => event.churchId === churchId && event.id === eventId);
  }
}
