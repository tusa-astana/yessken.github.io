import { Injectable, signal, computed } from '@angular/core';

export interface UserProfile {
  userId: string;
  name: string;
  avatar?: string;
  eventsGoing: number;
  interestsJoined: number;
  activityStreak: number;
  followers: number;
  following: number;
}

@Injectable({ providedIn: 'root' })
export class SocialService {
  following = signal<Set<string>>(new Set());
  followers = signal<Set<string>>(new Set());
  reactions = signal<{ eventId: string; userId: string; emoji: string }[]>([]);

  constructor() {
    this.loadSocialData();
  }

  private loadSocialData(): void {
    const saved = localStorage.getItem('tusa-social');
    if (!saved) return;

    try {
      const data = JSON.parse(saved);
      if (data.following) this.following.set(new Set(data.following));
      if (data.followers) this.followers.set(new Set(data.followers));
      if (data.reactions) this.reactions.set(data.reactions);
    } catch (e) {
      console.error('Failed to load social data:', e);
    }
  }

  private saveSocialData(): void {
    const data = {
      following: Array.from(this.following()),
      followers: Array.from(this.followers()),
      reactions: this.reactions(),
    };
    localStorage.setItem('tusa-social', JSON.stringify(data));
  }

  toggleFollow(userId: string): boolean {
    const isFollowing = this.following().has(userId);
    if (isFollowing) {
      this.following.update(f => {
        f.delete(userId);
        return new Set(f);
      });
    } else {
      this.following.update(f => new Set([...f, userId]));
    }
    this.saveSocialData();
    return !isFollowing;
  }

  isFollowing(userId: string): boolean {
    return this.following().has(userId);
  }

  addReaction(eventId: string, emoji: string): void {
    const userId = localStorage.getItem('tusa-user-id') || 'anonymous';
    const existing = this.reactions().find(r => r.eventId === eventId && r.userId === userId);

    if (existing) {
      existing.emoji = emoji;
    } else {
      this.reactions.update(r => [...r, { eventId, userId, emoji }]);
    }
    this.saveSocialData();
  }

  getEventReactions(eventId: string): { emoji: string; count: number }[] {
    const rByEmoji = this.reactions()
      .filter(r => r.eventId === eventId)
      .reduce((acc, r) => {
        acc[r.emoji] = (acc[r.emoji] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

    return Object.entries(rByEmoji)
      .map(([emoji, count]) => ({ emoji, count }))
      .sort((a, b) => b.count - a.count);
  }

  getUserReaction(eventId: string): string | null {
    const userId = localStorage.getItem('tusa-user-id') || 'anonymous';
    const reaction = this.reactions().find(r => r.eventId === eventId && r.userId === userId);
    return reaction?.emoji || null;
  }
}
