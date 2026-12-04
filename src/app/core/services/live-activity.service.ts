import { Injectable, signal, computed, Signal } from '@angular/core';

export interface LiveActivity {
  eventId: string;
  viewCount: number;
  lastUpdated: Date;
}

@Injectable({ providedIn: 'root' })
export class LiveActivityService {
  private activities = signal<Map<string, LiveActivity>>(new Map());

  constructor() {
    this.initializeDemoData();
  }

  private initializeDemoData(): void {
    // Simulate live activity data
    const demoActivities = new Map<string, LiveActivity>();
    // Will be populated from events
    this.activities.set(demoActivities);
  }

  getActivityForEvent(eventId: string): Signal<number> {
    return computed(() => {
      const activity = this.activities().get(eventId);
      return activity?.viewCount || Math.floor(Math.random() * 50) + 1;
    });
  }

  incrementActivity(eventId: string): void {
    const current = this.activities();
    const existing = current.get(eventId) || { eventId, viewCount: 0, lastUpdated: new Date() };
    existing.viewCount += 1;
    existing.lastUpdated = new Date();
    current.set(eventId, existing);
  }

  getPopularityLabel(viewCount: number): string {
    if (viewCount > 100) return '🔥 Очень популярно';
    if (viewCount > 50) return '🔥 Популярное';
    if (viewCount > 20) return '📈 Растет популярность';
    if (viewCount > 10) return '👀 Смотрят';
    return '';
  }
}
