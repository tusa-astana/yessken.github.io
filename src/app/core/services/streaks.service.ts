import { Injectable, signal, computed } from '@angular/core';

export interface Streak {
  id: string;
  name: string;
  icon: string;
  current: number;
  goal: number;
  lastActionDate: Date;
  active: boolean;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  icon: string;
  progress: number;
  goal: number;
  reward: string;
  endDate: Date;
}

@Injectable({ providedIn: 'root' })
export class StreaksService {
  private streaks = signal<Streak[]>([]);
  private challenges = signal<Challenge[]>([]);
  private localStorage_key_streaks = 'tusa_streaks';
  private localStorage_key_challenges = 'tusa_challenges';

  constructor() {
    this.initializeStreaks();
    this.initializeChallenges();
  }

  private initializeStreaks(): void {
    const streaks: Streak[] = [
      {
        id: 'daily-viewer',
        name: 'Ежедневный зритель',
        icon: '👀',
        current: 3,
        goal: 7,
        lastActionDate: new Date(),
        active: true
      },
      {
        id: 'event-collector',
        name: 'Сборщик событий',
        icon: '📌',
        current: 12,
        goal: 20,
        lastActionDate: new Date(),
        active: true
      },
      {
        id: 'sharer',
        name: 'Раздельщик',
        icon: '📤',
        current: 5,
        goal: 10,
        lastActionDate: new Date(),
        active: true
      }
    ];
    this.streaks.set(streaks);
  }

  private initializeChallenges(): void {
    const challenges: Challenge[] = [
      {
        id: 'week-5-events',
        name: 'Неделя активности',
        description: 'Посети 5 событий за неделю',
        icon: '🔥',
        progress: 3,
        goal: 5,
        reward: '🏆 Badge: Активист',
        endDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000)
      },
      {
        id: 'free-events',
        name: 'Бюджетник',
        description: 'Посети 5 бесплатных событий',
        icon: '💰',
        progress: 2,
        goal: 5,
        reward: '💎 Badge: Экономист',
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      },
      {
        id: 'category-master',
        name: 'Категорийный мастер',
        description: 'Посети события из 3+ разных категорий',
        icon: '🎯',
        progress: 2,
        goal: 3,
        reward: '⭐ Badge: Всеядный',
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      }
    ];
    this.challenges.set(challenges);
  }

  getStreaks(): Streak[] {
    return this.streaks();
  }

  getChallenges(): Challenge[] {
    return this.challenges();
  }

  updateStreakProgress(streakId: string): void {
    const streaks = this.streaks();
    const streak = streaks.find(s => s.id === streakId);
    if (streak) {
      streak.current = Math.min(streak.current + 1, streak.goal);
      streak.lastActionDate = new Date();
      this.saveStreaks();
    }
  }

  updateChallengeProgress(challengeId: string): void {
    const challenges = this.challenges();
    const challenge = challenges.find(c => c.id === challengeId);
    if (challenge) {
      challenge.progress = Math.min(challenge.progress + 1, challenge.goal);
      this.saveChallenges();
    }
  }

  getActiveStreaks = computed(() => {
    return this.streaks().filter(s => s.active);
  });

  getActiveChallenges = computed(() => {
    return this.challenges().filter(c => new Date(c.endDate) > new Date());
  });

  private saveStreaks(): void {
    localStorage.setItem(this.localStorage_key_streaks, JSON.stringify(this.streaks()));
  }

  private saveChallenges(): void {
    localStorage.setItem(this.localStorage_key_challenges, JSON.stringify(this.challenges()));
  }
}
