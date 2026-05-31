import { Body, Controller, Get, Inject, Param, Patch, Post, UseGuards } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse, parseOrBadRequest } from "../common/http-response.js";
import { parseEventCreate, parseEventUpdate } from "../parseInputs.js";
import { EventsService } from "./events.service.js";

/** Routes church-scoped event requests to the event domain service. */
@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class EventsController {
  constructor(@Inject(EventsService) private readonly eventsService: EventsService) {}

  @Get("events")
  async events() {
    return dataResponse(await this.eventsService.listEvents());
  }

  @Post("events")
  async createEvent(@Body() body: unknown) {
    const input = parseOrBadRequest(body, parseEventCreate, "invalid_event_create");

    return dataResponse(await this.eventsService.createEvent(input));
  }

  @Get("events/:eventId")
  async event(@Param("eventId") eventId: string) {
    return dataResponse(await this.eventsService.getEvent(eventId));
  }

  @Patch("events/:eventId")
  async updateEvent(@Param("eventId") eventId: string, @Body() body: unknown) {
    const input = parseOrBadRequest(body, parseEventUpdate, "invalid_event_update");

    return dataResponse(await this.eventsService.updateEvent(eventId, input));
  }
}
