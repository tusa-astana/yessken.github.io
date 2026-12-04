import { Injectable } from '@angular/core';

export interface InterestGroup {
  id: string;
  name: string;
  description: string;
  icon: string;
  memberCount: number;
  isJoined: boolean;
  url?: string;
}

export interface Gathering {
  id: string;
  title: string;
  date: string;
  time: string;
  place: string;
  description: string;
  joined: boolean;
  attendeeCount: number;
}

@Injectable({ providedIn: 'root' })
export class InterestsApiService {
  private mockGroups: InterestGroup[] = [
    { id: '1', name: 'Настольные игры', description: 'Клуб настольных игр', icon: '🎲', memberCount: 342, isJoined: false, url: 'https://t.me/boardgames_astana' },
    { id: '2', name: 'Программисты', description: 'Сообщество разработчиков', icon: '💻', memberCount: 1250, isJoined: false, url: 'https://t.me/devs_astana' },
    { id: '3', name: 'Йога и фитнес', description: 'Здоровый образ жизни', icon: '🧘', memberCount: 567, isJoined: false, url: 'https://t.me/yoga_astana' },
    { id: '4', name: 'Путешественники', description: 'Любители приключений', icon: '✈️', memberCount: 892, isJoined: false, url: 'https://t.me/travelers_astana' },
    { id: '5', name: 'Фотография', description: 'Клуб фотографов', icon: '📸', memberCount: 456, isJoined: false, url: 'https://t.me/photographers_astana' },
    { id: '6', name: 'Музыканты', description: 'Музыкальное сообщество', icon: '🎵', memberCount: 678, isJoined: false, url: 'https://t.me/musicians_astana' },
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
      group.isJoined = true;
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
      group.isJoined = false;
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

  async report(groupId: string, userId: string, reason: string, details: string): Promise<boolean> {
    return true;
  }

  async submitCommunity(data: any): Promise<boolean> {
    const groups = await this.load();
    groups.push({
      id: String(groups.length + 1),
      name: data.communityName,
      description: data.communityDescription,
      icon: '🆕',
      memberCount: 1,
      isJoined: true,
      url: data.communityUrl,
    });
    localStorage.setItem('tusa-interests', JSON.stringify(groups));
    return true;
  }

  async createGathering(groupId: string, data: any): Promise<Gathering> {
    return {
      id: String(Date.now()),
      title: data.title,
      date: data.date,
      time: data.time,
      place: data.place,
      description: data.description,
      joined: true,
      attendeeCount: 1,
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
}
