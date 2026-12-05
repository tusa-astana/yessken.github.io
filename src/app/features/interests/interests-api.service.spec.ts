import { TestBed } from '@angular/core/testing';
import { InterestsApiService } from './interests-api.service';

describe('InterestsApiService', () => {
  let service: InterestsApiService;

  beforeEach(() => {
    window.localStorage.removeItem('tusa-interests');
    TestBed.configureTestingModule({ providers: [InterestsApiService] });
    service = TestBed.inject(InterestsApiService);
  });

  afterEach(() => {
    window.localStorage.removeItem('tusa-interests');
    TestBed.resetTestingModule();
  });

  it('loads the default interest groups when nothing is saved', async () => {
    const groups = await service.load();
    expect(groups.length).toBeGreaterThan(0);
    expect(groups.every((group) => !group.isMember && group.gatherings.length === 0)).toBe(true);
  });

  it('falls back to defaults when saved data is corrupted', async () => {
    window.localStorage.setItem('tusa-interests', '{not json');
    expect((await service.load()).length).toBeGreaterThan(0);
  });

  it('joins and leaves a group without double counting', async () => {
    const [group] = await service.load();
    await expect(service.join(group.id, false, true)).resolves.toBe(true);
    await expect(service.join(group.id, false, true)).resolves.toBe(true);
    let saved = (await service.load()).find((item) => item.id === group.id)!;
    expect(saved.isMember).toBe(true);
    expect(saved.memberCount).toBe(group.memberCount + 1);

    await service.leave(group.id);
    await service.leave(group.id);
    saved = (await service.load()).find((item) => item.id === group.id)!;
    expect(saved.isMember).toBe(false);
    expect(saved.memberCount).toBe(group.memberCount);
  });

  it('rejects actions for unknown groups', async () => {
    await expect(service.join('missing', false, false)).resolves.toBe(false);
    await expect(service.createGathering('missing', { title: 'x', date: '2030-01-01', time: '19:00', place: 'x', details: '' })).resolves.toBeNull();
  });

  it('persists a created gathering with a shareable id and lets the host cancel it', async () => {
    const [group] = await service.load();
    const created = await service.createGathering(group.id, { title: 'Настолки', date: '2099-01-01', time: '19:00', place: 'Кофейня', details: 'Приходите', isOpen: true });
    expect(created?.id).toMatch(/^[a-f\d]{32}$/);
    expect(created).toMatchObject({ isHost: true, userGoing: true, goingCount: 1, isOpen: true, details: 'Приходите' });

    const saved = (await service.load()).find((item) => item.id === group.id)!;
    expect(saved.gatherings.map((item) => item.title)).toEqual(['Настолки']);

    await expect(service.cancelGathering(group.id, created!.id)).resolves.toBe(true);
    expect((await service.load()).find((item) => item.id === group.id)!.gatherings).toEqual([]);
  });

  it('tracks attendance on a gathering', async () => {
    const [group] = await service.load();
    const created = (await service.createGathering(group.id, { title: 'Встреча', date: '2099-01-01', time: '19:00', place: 'Парк', details: '' }))!;
    await service.leaveGathering(group.id, created.id);
    let gathering = (await service.load())[0].gatherings[0];
    expect(gathering).toMatchObject({ userGoing: false, goingCount: 0 });

    await service.joinGathering(group.id, created.id);
    gathering = (await service.load())[0].gatherings[0];
    expect(gathering).toMatchObject({ userGoing: true, goingCount: 1 });
  });

  it('attaches a submitted community to every selected interest', async () => {
    const groups = await service.load();
    const ids = [groups[0].id, groups[1].id];
    await expect(service.submitCommunity({ title: 'Astana Reddit', description: '', platform: 'reddit', url: 'https://www.reddit.com/r/Astana', interestIds: ids })).resolves.toBe(true);

    const saved = await service.load();
    for (const id of ids) expect(saved.find((group) => group.id === id)!.communities?.map((community) => community.title)).toEqual(['Astana Reddit']);
    expect(saved[2].communities).toEqual([]);
  });

  it('refuses a community without a title or interests', async () => {
    const [group] = await service.load();
    await expect(service.submitCommunity({ title: ' ', description: '', platform: 'telegram', url: 'https://t.me/x', interestIds: [group.id] })).resolves.toBe(false);
    await expect(service.submitCommunity({ title: 'Ok', description: '', platform: 'telegram', url: 'https://t.me/x', interestIds: [] })).resolves.toBe(false);
  });

  it('lists only open upcoming gatherings in the public feed, soonest first', async () => {
    const [group] = await service.load();
    await service.createGathering(group.id, { title: 'Поздняя', date: '2099-02-01', time: '20:00', place: 'A', details: '', isOpen: true });
    await service.createGathering(group.id, { title: 'Ранняя', date: '2099-01-01', time: '10:00', place: 'B', details: '', isOpen: true });
    await service.createGathering(group.id, { title: 'Закрытая', date: '2099-01-02', time: '10:00', place: 'C', details: '', isOpen: false });
    await service.createGathering(group.id, { title: 'Прошла', date: '2000-01-01', time: '10:00', place: 'D', details: '', isOpen: true });

    const feed = (await service.loadUpcomingGatherings())!;
    expect(feed.map((item) => item.title)).toEqual(['Ранняя', 'Поздняя']);
    expect(feed[0]).toMatchObject({ interestId: group.id, interestName: group.name });
  });
});
