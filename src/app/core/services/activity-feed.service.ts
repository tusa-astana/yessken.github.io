import { Injectable, signal, computed } from '@angular/core';

export interface ActivityEvent {
  id: string;
  type: 'view' | 'favorite' | 'share' | 'join';
  user: string;
  avatar: string;
  eventTitle: string;
  timestamp: Date;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ActivityFeedService {
  private activities = signal<ActivityEvent[]>([]);
  private readonly localStorage_key = 'tusa_activity_feed';

  constructor() {
    this.loadFromStorage();
    this.generateDemoActivity();
  }

  private generateDemoActivity(): void {
    const demoActivities: ActivityEvent[] = [
      {
        id: '1',
        type: 'view',
        user: 'Марат',
        avatar: '👨',
        eventTitle: 'Концерт Enot',
        timestamp: new Date(Date.now() - 2 * 60 * 1000),
        message: '👀 Марат смотрит концерт Enot'
      },
      {
        id: '2',
        type: 'favorite',
        user: 'Катя',
        avatar: '👩',
        eventTitle: 'Blockchain Conference',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        message: '❤️ Катя добавила в избранное Blockchain Conference'
      },
      {
        id: '3',
        type: 'join',
        user: 'Айгерим',
        avatar: '👱‍♀️',
        eventTitle: 'Art Exhibition',
        timestamp: new Date(Date.now() - 10 * 60 * 1000),
        message: '🚀 Айгерим присоединилась к Art Exhibition'
      },
      {
        id: '4',
        type: 'share',
        user: 'Максим',
        avatar: '🧔',
        eventTitle: 'Football Game',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        message: '📤 Максим поделился Football Game'
      },
      {
        id: '5',
        type: 'view',
        user: 'Лена',
        avatar: '👧',
        eventTitle: 'Yoga Session',
        timestamp: new Date(Date.now() - 20 * 60 * 1000),
        message: '👀 Лена смотрит Yoga Session'
      }
    ];

    this.activities.set(demoActivities);
  }

  getActivities(): ActivityEvent[] {
    return this.activities();
  }

  addActivity(activity: Omit<ActivityEvent, 'id' | 'timestamp'>): void {
    const newActivity: ActivityEvent = {
      ...activity,
      id: Date.now().toString(),
      timestamp: new Date()
    };

    const current = this.activities();
    this.activities.set([newActivity, ...current.slice(0, 19)]);
    this.saveToStorage();
  }

  getRecentActivity = computed(() => {
    return this.activities().slice(0, 5);
  });

  private saveToStorage(): void {
    const data = this.activities().map(a => ({
      ...a,
      timestamp: a.timestamp.toISOString()
    }));
    localStorage.setItem(this.localStorage_key, JSON.stringify(data));
  }

  private loadFromStorage(): void {
    const data = localStorage.getItem(this.localStorage_key);
    if (data) {
      try {
        const activities = JSON.parse(data).map((a: any) => ({
          ...a,
          timestamp: new Date(a.timestamp)
        }));
        this.activities.set(activities);
      } catch (e) {
        console.error('Failed to load activities:', e);
      }
    }
  }
}
