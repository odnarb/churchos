import { Injectable } from '@nestjs/common';
import { DashboardRepository } from './dashboard.repository';
import type { DashboardSummary } from './dashboard.types';

@Injectable()
export class DashboardService {
  constructor(private readonly dashboardRepository: DashboardRepository) {}

  getSummary(): DashboardSummary {
    return this.dashboardRepository.getSummary();
  }

  getSummaryByChurch(churchId: string): DashboardSummary {
    return this.dashboardRepository.getSummaryByChurchId(churchId);
  }
}
