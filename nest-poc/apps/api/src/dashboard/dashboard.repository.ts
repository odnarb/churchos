import { Injectable } from '@nestjs/common';
import { dashboardSummary, dashboardSummaryByChurchId } from './dashboard.mock';
import type { DashboardSummary } from './dashboard.types';

@Injectable()
export class DashboardRepository {
  getSummary(): DashboardSummary {
    return dashboardSummary;
  }

  getSummaryByChurchId(churchId: string): DashboardSummary {
    return dashboardSummaryByChurchId[churchId] ?? dashboardSummary;
  }
}
