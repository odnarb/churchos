import { DashboardRepository } from './dashboard.repository';
import { DashboardService } from './dashboard.service';

describe('DashboardService', () => {
  let service: DashboardService;

  beforeEach(() => {
    service = new DashboardService(new DashboardRepository());
  });

  it('returns dashboard summary cards', () => {
    const summary = service.getSummary();

    expect(summary.cards.length).toBeGreaterThan(0);
    expect(summary.cards[0]).toHaveProperty('title');
  });
});
