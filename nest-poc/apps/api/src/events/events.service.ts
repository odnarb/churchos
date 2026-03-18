import { Injectable } from '@nestjs/common';
import { EventsRepository } from './events.repository';
import type { EventDetail, EventSummary } from './events.types';
import { toEventSummary } from './events.mapper';

@Injectable()
export class EventsService {
  constructor(private readonly eventsRepository: EventsRepository) {}

  listEvents(): EventSummary[] {
    return this.eventsRepository.findAll().map(toEventSummary);
  }

  listEventsByChurch(churchId: string): EventSummary[] {
    return this.eventsRepository.findAllByChurchId(churchId).map(toEventSummary);
  }

  getEventById(eventId: string): EventDetail | undefined {
    return this.eventsRepository.findById(eventId);
  }

  getEventByChurchAndId(churchId: string, eventId: string): EventDetail | undefined {
    return this.eventsRepository.findByChurchIdAndId(churchId, eventId);
  }
}
