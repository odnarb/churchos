import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ChurchMembershipGuard } from '../auth/church-membership.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { FollowUpService } from './follow-up.service';

@UseGuards(JwtAuthGuard, ChurchMembershipGuard, RolesGuard)
@Roles('owner', 'admin', 'leader', 'coordinator')
@Controller('churches/:churchId/follow-up')
export class ChurchFollowUpController {
  constructor(private readonly followUpService: FollowUpService) {}

  @Get('items')
  listQueue(@Param('churchId') churchId: string) {
    return this.followUpService.listQueueByChurch(churchId);
  }
}