import { Injectable } from '@angular/core';
import type { InterestGroup, InterestCommunityReview, InterestReport, InterestGatheringPreview, InterestGathering } from './interest.model';

@Injectable({ providedIn: 'root' })
export class InterestsApiService {
  private mockGroups: InterestGroup[] = [
    { id: '1', name: 'Настольные игры', description: 'Клуб настольных игр', emoji: '🎲', memberCount: 342, isMember: false, notifyNewGatherings: false, gatherings: [] },
    { id: '2', name: 'Программисты', description: 'Сообщество разработчиков', emoji: '💻', memberCount: 1250, isMember: false, notifyNewGatherings: false, gatherings: [] },
    { id: '3', name: 'Йога и фитнес', description: 'Здоровый образ жизни', emoji: '🧘', memberCount: 567, isMember: false, notifyNewGatherings: false, gatherings: [] },
    { id: '4', name: 'Путешественники', description: 'Любители приключений', emoji: '✈️', memberCount: 892, isMember: false, notifyNewGatherings: false, gatherings: [] },
    { id: '5', name: 'Фотография', description: 'Клуб фотографов', emoji: '📸', memberCount: 456, isMember: false, notifyNewGatherings: false, gatherings: [] },
    { id: '6', name: 'Музыканты', description: 'Музыкальное сообщество', emoji: '🎵', memberCount: 678, isMember: false, notifyNewGatherings: false, gatherings: [] },
  ];

  async load(): Promise<InterestGroup[]> {
    // Load from localStorage with fallback to mock data
    const saved = localStorage.getItem('tusa-interests');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return this.mockGroups;
      }
    }
    return this.mockGroups;
  }

  async join(groupId: string, hideProfile: boolean, openToMeet: boolean): Promise<boolean> {
    const groups = await this.load();
    const group = groups.find(g => g.id === groupId);
    if (group) {
      group.isMember = true;
      group.memberCount++;
      localStorage.setItem('tusa-interests', JSON.stringify(groups));
      return true;
    }
    return false;
  }

  async leave(groupId: string): Promise<boolean> {
    const groups = await this.load();
    const group = groups.find(g => g.id === groupId);
    if (group) {
      group.isMember = false;
      group.memberCount = Math.max(1, group.memberCount - 1);
      localStorage.setItem('tusa-interests', JSON.stringify(groups));
      return true;
    }
    return false;
  }

  async setGatheringNotifications(groupId: string, enabled: boolean): Promise<boolean> {
    return true;
  }

  async markGatheringNotificationRead(groupId: string, gatheringId: string): Promise<boolean> {
    return true;
  }

  async members(groupId: string): Promise<any[]> {
    return [
      { telegramUserId: 'user1', firstName: 'Марат', lastName: 'К.' },
      { telegramUserId: 'user2', firstName: 'Лена', lastName: 'А.' },
      { telegramUserId: 'user3', firstName: 'Даня', lastName: 'С.' },
    ];
  }

  async report(groupId: string, userId: number, reason: string, details: string): Promise<boolean> {
    return true;
  }

  async submitCommunity(data: any): Promise<boolean> {
    const groups = await this.load();
    groups.push({
      id: String(groups.length + 1),
      name: data.communityName,
      description: data.communityDescription,
      emoji: '🆕',
      memberCount: 1,
      isMember: true,
      notifyNewGatherings: false,
      gatherings: [],
    });
    localStorage.setItem('tusa-interests', JSON.stringify(groups));
    return true;
  }

  async createGathering(groupId: string, data: any): Promise<InterestGathering> {
    return {
      id: String(Date.now()),
      interestId: groupId,
      title: data.title,
      date: data.date,
      time: data.time,
      place: data.place,
      details: data.description,
      goingCount: 1,
      userGoing: true,
      isHost: true,
      isOpen: data.isOpen ?? false,
      isNew: false,
    };
  }

  async joinGathering(groupId: string, gatheringId: string): Promise<boolean> {
    return true;
  }

  async leaveGathering(groupId: string, gatheringId: string): Promise<boolean> {
    return true;
  }

  async cancelGathering(groupId: string, gatheringId: string): Promise<boolean> {
    return true;
  }

  async loadPendingCommunities(): Promise<InterestCommunityReview[] | null> {
    return null;
  }

  async reviewCommunity(id: string, action: 'approve' | 'reject'): Promise<boolean> {
    return true;
  }

  async loadReports(): Promise<InterestReport[] | null> {
    return null;
  }

  async reviewReport(id: string, action: 'dismiss' | 'suspend'): Promise<boolean> {
    return true;
  }

  async loadUpcomingGatherings(): Promise<InterestGatheringPreview[] | null> {
    return null;
  }
}
