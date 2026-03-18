import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { ChurchDashboardController } from './church-dashboard.controller';
import { DashboardRepository } from './dashboard.repository';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [AuthModule],
  controllers: [ChurchDashboardController],
  providers: [DashboardRepository, DashboardService],
  exports: [DashboardService],
})
export class DashboardModule {}
