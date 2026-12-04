import { Injectable, signal, computed } from '@angular/core';
import { DataService } from './data.service';
import type { EventItem } from '../types/event.model';

@Injectable({ providedIn: 'root' })
export class RecommendationsService {
  private userPreferences = signal<Set<string>>(new Set());
  private viewedEvents = signal<Set<string>>(new Set());
  private localStorage_key = 'tusa_recommendations';

  constructor(private data: DataService) {
    this.loadFromStorage();
  }

  trackView(eventId: string, category: string): void {
    this.viewedEvents.update(s => new Set([...s, eventId]));
    this.userPreferences.update(s => new Set([...s, category]));
    this.saveToStorage();
  }

  getRecommendedEvents = computed(() => {
    const allEvents: EventItem[] = [];
    this.data.getEvents().subscribe(events => {
      allEvents.push(...events);
    }).unsubscribe();

    const prefs = this.userPreferences();
    const viewed = this.viewedEvents();

    // Рекомендовать события из предпочитаемых категорий, которые не смотрел
    return allEvents
      .filter(e => !viewed.has(e.id))
      .sort((a, b) => {
        const aScore = prefs.has(a.category) ? 1 : 0;
        const bScore = prefs.has(b.category) ? 1 : 0;
        return bScore - aScore;
      })
      .slice(0, 6);
  });

  getUserCategoryPreferences(): string[] {
    return Array.from(this.userPreferences());
  }

  private saveToStorage(): void {
    const data = {
      preferences: Array.from(this.userPreferences()),
      viewed: Array.from(this.viewedEvents())
    };
    localStorage.setItem(this.localStorage_key, JSON.stringify(data));
  }

  private loadFromStorage(): void {
    const data = localStorage.getItem(this.localStorage_key);
    if (data) {
      try {
        const parsed = JSON.parse(data);
        this.userPreferences.set(new Set(parsed.preferences || []));
        this.viewedEvents.set(new Set(parsed.viewed || []));
      } catch (e) {
        console.error('Failed to load recommendations:', e);
      }
    }
  }
}
