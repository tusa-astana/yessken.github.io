import { Injectable, signal, computed } from '@angular/core';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: Date;
  progress?: number;
  total?: number;
}

@Injectable({ providedIn: 'root' })
export class AchievementsService {
  private badges = signal<Badge[]>([]);
  private eventCount = signal(0);
  private localStorage_key = 'tusa_badges';

  badgesUnlocked = computed(() => this.badges().filter(b => b.unlocked).length);
  totalBadges = computed(() => this.badges().length);

  constructor() {
    this.initializeBadges();
    this.loadFromStorage();
  }

  private initializeBadges(): void {
    this.badges.set([
      {
        id: 'first-event',
        name: '🎉 Первое событие',
        description: 'Просмотрел первое событие',
        icon: '🎉',
        unlocked: false
      },
      {
        id: 'five-events',
        name: '🌟 Пятизвездный',
        description: 'Просмотрел 5 событий',
        icon: '⭐',
        unlocked: false,
        progress: 0,
        total: 5
      },
      {
        id: 'category-collector',
        name: '🎯 Коллекционер',
        description: 'События из 5+ разных категорий',
        icon: '🎯',
        unlocked: false,
        progress: 0,
        total: 5
      },
      {
        id: 'night-owl',
        name: '🌙 Ночной сова',
        description: '5 событий после 20:00',
        icon: '🌙',
        unlocked: false,
        progress: 0,
        total: 5
      },
      {
        id: 'free-spirit',
        name: '💰 Экономист',
        description: '10 бесплатных событий',
        icon: '💎',
        unlocked: false,
        progress: 0,
        total: 10
      },
      {
        id: 'social-butterfly',
        name: '🦋 Социальная бабочка',
        description: 'Поделился событием 10 раз',
        icon: '🦋',
        unlocked: false,
        progress: 0,
        total: 10
      },
      {
        id: 'collector',
        name: '❤️ Коллекционер событий',
        description: '20 событий в избранном',
        icon: '❤️',
        unlocked: false,
        progress: 0,
        total: 20
      },
      {
        id: 'roulette-addict',
        name: '🎰 Удачный',
        description: 'Крутил рулетку 50 раз',
        icon: '🎰',
        unlocked: false,
        progress: 0,
        total: 50
      }
    ]);
  }

  unlockBadge(badgeId: string): void {
    const badges = this.badges();
    const badge = badges.find(b => b.id === badgeId);
    if (badge && !badge.unlocked) {
      badge.unlocked = true;
      badge.unlockedDate = new Date();
      this.saveToStorage();
    }
  }

  updateProgress(badgeId: string, progress: number): void {
    const badges = this.badges();
    const badge = badges.find(b => b.id === badgeId);
    if (badge && badge.total) {
      badge.progress = Math.min(progress, badge.total);
      if (badge.progress >= badge.total && !badge.unlocked) {
        this.unlockBadge(badgeId);
      }
      this.saveToStorage();
    }
  }

  getBadges(): Badge[] {
    return this.badges();
  }

  getUnlockedBadges(): Badge[] {
    return this.badges().filter(b => b.unlocked);
  }

  private saveToStorage(): void {
    const data = this.badges().map(b => ({
      ...b,
      unlockedDate: b.unlockedDate?.toISOString()
    }));
    localStorage.setItem(this.localStorage_key, JSON.stringify(data));
  }

  private loadFromStorage(): void {
    const data = localStorage.getItem(this.localStorage_key);
    if (data) {
      try {
        const badges = JSON.parse(data);
        this.badges.set(badges.map((b: any) => ({
          ...b,
          unlockedDate: b.unlockedDate ? new Date(b.unlockedDate) : undefined
        })));
      } catch (e) {
        console.error('Failed to load badges:', e);
      }
    }
  }
}
