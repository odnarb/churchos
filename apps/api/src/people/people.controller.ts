import { Body, Controller, Get, Inject, Param, Patch, Post, UseGuards } from "@nestjs/common";

import { ChurchContextGuard } from "../churches/church-context.guard.js";
import { dataResponse, parseOrBadRequest } from "../common/http-response.js";
import {
  parseFamilyInput,
  parsePersonInput,
} from "../parseInputs.js";
import { PeopleService } from "./people.service.js";

/** Routes people and family requests to the people domain service. */
@Controller("churches/:churchId")
@UseGuards(ChurchContextGuard)
export class PeopleController {
  constructor(@Inject(PeopleService) private readonly peopleService: PeopleService) {}

  @Get("people")
  async people() {
    return dataResponse(await this.peopleService.listPeople());
  }

  @Post("people")
  async createPerson(@Body() body: unknown) {
    const input = parseOrBadRequest(body, parsePersonInput, "invalid_person_create");

    return dataResponse(await this.peopleService.createPerson(input));
  }

  @Patch("people/:personId")
  async updatePerson(@Param("personId") personId: string, @Body() body: unknown) {
    const input = parseOrBadRequest(body, parsePersonInput, "invalid_person_update");

    return dataResponse(await this.peopleService.updatePerson(personId, input));
  }

  @Get("families")
  async families() {
    return dataResponse(await this.peopleService.listFamilies());
  }

  @Post("families")
  async createFamily(@Body() body: unknown) {
    const input = parseOrBadRequest(body, parseFamilyInput, "invalid_family_create");

    return dataResponse(await this.peopleService.createFamily(input));
  }

  @Get("families/:familyId")
  async family(@Param("familyId") familyId: string) {
    return dataResponse(await this.peopleService.getFamily(familyId));
  }

  @Patch("families/:familyId")
  async updateFamily(@Param("familyId") familyId: string, @Body() body: unknown) {
    const input = parseOrBadRequest(body, parseFamilyInput, "invalid_family_update");

    return dataResponse(await this.peopleService.updateFamily(familyId, input));
  }
}
