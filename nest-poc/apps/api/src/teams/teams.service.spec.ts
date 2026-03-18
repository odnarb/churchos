import { TeamsService } from './teams.service';
import { TeamsRepository } from './teams.repository';

describe('TeamsService', () => {
  let service: TeamsService;

  beforeEach(() => {
    service = new TeamsService(new TeamsRepository());
  });

  it('returns mock-backed team summaries for a church', () => {
    const items = service.listTeamsByChurch('chr-grace-harbor');

    expect(items.length).toBeGreaterThan(0);
    expect(items[0]).toHaveProperty('id');
    expect(items[0]).toHaveProperty('name');
    expect(items[0]).not.toHaveProperty('leaderId');
  });

  it('returns an empty list for an unknown church', () => {
    const items = service.listTeamsByChurch('chr-unknown');

    expect(items).toEqual([]);
  });

  it('returns team detail when id and church match', () => {
    const team = service.getTeamByChurchAndId('chr-grace-harbor', 'team-worship');

    expect(team).toBeDefined();
    expect(team?.name).toBe('Worship Team');
    expect(team?.churchId).toBe('chr-grace-harbor');
  });

  it('returns undefined when team belongs to a different church', () => {
    const team = service.getTeamByChurchAndId('chr-riverstone', 'team-worship');

    expect(team).toBeUndefined();
  });

  it('returns undefined when team id does not exist', () => {
    expect(service.getTeamByChurchAndId('chr-grace-harbor', 'missing-id')).toBeUndefined();
  });
});
