import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ChurchMembershipGuard } from '../auth/church-membership.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { DashboardService } from './dashboard.service';

@UseGuards(JwtAuthGuard, ChurchMembershipGuard)
@Controller('churches/:churchId/dashboard')
export class ChurchDashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('summary')
  getSummary(@Param('churchId') churchId: string) {
    return this.dashboardService.getSummaryByChurch(churchId);
  }
}