import { Controller, Get, NotFoundException, Param, UseGuards } from '@nestjs/common';
import { ChurchMembershipGuard } from '../auth/church-membership.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { EventsService } from './events.service';

@UseGuards(JwtAuthGuard, ChurchMembershipGuard)
@Controller('churches/:churchId/events')
export class ChurchEventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  listEvents(@Param('churchId') churchId: string) {
    return {
      items: this.eventsService.listEventsByChurch(churchId),
    };
  }

  @Get(':eventId')
  getEventById(@Param('churchId') churchId: string, @Param('eventId') eventId: string) {
    const event = this.eventsService.getEventByChurchAndId(churchId, eventId);

    if (!event) {
      throw new NotFoundException(`Event ${eventId} was not found for church ${churchId}`);
    }

    return event;
  }
}
