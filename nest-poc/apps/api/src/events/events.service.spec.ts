import { EventsService } from './events.service';
import { EventsRepository } from './events.repository';

describe('EventsService', () => {
  let service: EventsService;

  beforeEach(() => {
    service = new EventsService(new EventsRepository());
  });

  it('returns mock-backed event summaries', () => {
    const items = service.listEvents();

    expect(items.length).toBeGreaterThan(0);
    expect(items[0]).toHaveProperty('id');
    expect(items[0]).toHaveProperty('name');
    expect(items[0]).not.toHaveProperty('prepTasks');
  });

  it('returns an event detail when id exists', () => {
    const event = service.getEventById('evt-sun-930');

    expect(event).toBeDefined();
    expect(event?.prepTasks.length).toBeGreaterThan(0);
  });

  it('returns undefined when id does not exist', () => {
    expect(service.getEventById('missing-id')).toBeUndefined();
  });
});
