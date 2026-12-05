import { TestBed } from '@angular/core/testing';
import { MockDataService } from './mock-data.service';
import type { EventItem } from '../types/event.model';

describe('MockDataService', () => {
  beforeEach(() => {
    window.localStorage.removeItem('tusa-events');
    window.localStorage.removeItem('tusa-tickets');
  });

  afterEach(() => {
    window.localStorage.removeItem('tusa-events');
    TestBed.resetTestingModule();
  });

  const create = (): MockDataService => {
    TestBed.resetTestingModule();
    return TestBed.inject(MockDataService);
  };

  const summary = (event: EventItem | undefined) => event && { title: event.title, category: event.category, place: event.place, time: event.time, price: event.price };

  it('generates the same events on every load so shared event links stay valid', () => {
    const first = create();
    const second = create();
    expect(second.getEvents().length).toBe(first.getEvents().length);
    for (const id of ['1', '37', '250', '500']) {
      expect(summary(second.getEventById(id))).toEqual(summary(first.getEventById(id)));
    }
  });

  it('gives every event a unique id and a plausible start time', () => {
    const events = create().getEvents();
    const ids = events.map((event) => event.id);
    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
    expect(events.every((event) => /^(1\d|2[0-3]):(00|30)$/.test(event.time) || event.id.startsWith('demo-'))).toBe(true);
  });

  it('assigns an id to a created event and persists only user events', () => {
    const service = create();
    const base = service.getEvents();
    const { id: _id, ...draft } = base[0];
    const created = service.addEvent({ ...draft, title: 'Мой вечер' });

    expect(created.id).toMatch(/^user-/);
    expect(service.getEventById(created.id)?.title).toBe('Мой вечер');

    const stored = JSON.parse(window.localStorage.getItem('tusa-events') ?? '[]') as EventItem[];
    expect(stored.map((event) => event.id)).toEqual([created.id]);

    const reloaded = create();
    expect(reloaded.getEventById(created.id)?.title).toBe('Мой вечер');
    expect(reloaded.getEvents().length).toBe(base.length + 1);
  });

  it('drops id-less events saved by older versions', () => {
    window.localStorage.setItem('tusa-events', JSON.stringify([{ title: 'Без id', category: 'концерт' }]));
    const service = create();
    expect(service.getEvents().some((event) => event.title === 'Без id')).toBe(false);
    expect(window.localStorage.getItem('tusa-events')).toBe('[]');
  });
});
