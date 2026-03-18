import { FollowUpRepository } from './follow-up.repository';
import { FollowUpService } from './follow-up.service';

describe('FollowUpService', () => {
  let service: FollowUpService;

  beforeEach(() => {
    service = new FollowUpService(new FollowUpRepository());
  });

  it('returns follow-up queue items', () => {
    const queue = service.listQueue();

    expect(queue.items.length).toBeGreaterThan(0);
    expect(queue.items[0]).toHaveProperty('owner');
  });
});
