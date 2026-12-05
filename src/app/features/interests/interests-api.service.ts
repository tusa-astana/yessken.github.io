import { Injectable } from '@angular/core';
import type {
  InterestCommunity,
  InterestCommunityReview,
  InterestGathering,
  InterestGatheringPreview,
  InterestGroup,
  InterestMember,
  InterestReport,
} from './interest.model';

const STORAGE_KEY = 'tusa-interests';

const DEFAULT_GROUPS: ReadonlyArray<InterestGroup> = [
  { id: '1', name: 'Настольные игры', description: 'Клуб настольных игр', emoji: '🎲', memberCount: 342, isMember: false, notifyNewGatherings: false, communities: [], gatherings: [] },
  { id: '2', name: 'Программисты', description: 'Сообщество разработчиков', emoji: '💻', memberCount: 1250, isMember: false, notifyNewGatherings: false, communities: [], gatherings: [] },
  { id: '3', name: 'Йога и фитнес', description: 'Здоровый образ жизни', emoji: '🧘', memberCount: 567, isMember: false, notifyNewGatherings: false, communities: [], gatherings: [] },
  { id: '4', name: 'Путешественники', description: 'Любители приключений', emoji: '✈️', memberCount: 892, isMember: false, notifyNewGatherings: false, communities: [], gatherings: [] },
  { id: '5', name: 'Фотография', description: 'Клуб фотографов', emoji: '📸', memberCount: 456, isMember: false, notifyNewGatherings: false, communities: [], gatherings: [] },
  { id: '6', name: 'Музыканты', description: 'Музыкальное сообщество', emoji: '🎵', memberCount: 678, isMember: false, notifyNewGatherings: false, communities: [], gatherings: [] },
];

const DEMO_MEMBERS: ReadonlyArray<InterestMember> = [
  { telegramUserId: 1001, name: 'Марат К.', photoUrl: null, username: null, anonymous: false, openToMeet: true, isYou: false },
  { telegramUserId: 1002, name: 'Лена А.', photoUrl: null, username: null, anonymous: false, openToMeet: true, isYou: false },
  { telegramUserId: 1003, name: 'Даня С.', photoUrl: null, username: null, anonymous: false, openToMeet: false, isYou: false },
];

export interface CommunitySubmission {
  title: string;
  description: string;
  platform: 'telegram' | 'reddit';
  url: string;
  interestIds: string[];
}

export interface GatheringDraft {
  title: string;
  date: string;
  time: string;
  place: string;
  details: string;
  isOpen?: boolean;
}

/**
 * Frontend-only реализация: группы, встречи и членство хранятся в localStorage устройства.
 * Публичного API у приложения нет, поэтому админские списки (модерация, жалобы) всегда пусты.
 */
@Injectable({ providedIn: 'root' })
export class InterestsApiService {
  async load(): Promise<InterestGroup[]> {
    return this.read();
  }

  async join(groupId: string, _hideProfile: boolean, _openToMeet: boolean): Promise<boolean> {
    return this.update(groupId, (group) => {
      if (group.isMember) return;
      group.isMember = true;
      group.memberCount++;
    });
  }

  async leave(groupId: string): Promise<boolean> {
    return this.update(groupId, (group) => {
      if (!group.isMember) return;
      group.isMember = false;
      group.memberCount = Math.max(0, group.memberCount - 1);
      group.notifyNewGatherings = false;
    });
  }

  async setGatheringNotifications(groupId: string, enabled: boolean): Promise<boolean> {
    return this.update(groupId, (group) => { group.notifyNewGatherings = enabled; });
  }

  async markGatheringNotificationRead(groupId: string, gatheringId: string): Promise<boolean> {
    return this.updateGathering(groupId, gatheringId, (gathering) => { gathering.isNew = false; });
  }

  async members(_groupId: string): Promise<InterestMember[]> {
    return DEMO_MEMBERS.map((member) => ({ ...member }));
  }

  async report(_groupId: string, _userId: number, _reason: string, _details: string): Promise<boolean> {
    return true;
  }

  async submitCommunity(data: CommunitySubmission): Promise<boolean> {
    const community: InterestCommunity = {
      id: this.newId(),
      title: data.title.trim(),
      description: data.description.trim(),
      platform: data.platform,
      url: data.url.trim(),
    };
    if (!community.title || !community.url) return false;
    const groups = this.read();
    const targets = groups.filter((group) => data.interestIds.includes(group.id));
    if (!targets.length) return false;
    for (const group of targets) group.communities = [...(group.communities ?? []), community];
    this.write(groups);
    return true;
  }

  async createGathering(groupId: string, data: GatheringDraft): Promise<InterestGathering | null> {
    const groups = this.read();
    const group = groups.find((item) => item.id === groupId);
    if (!group) return null;
    const gathering: InterestGathering = {
      id: this.newId(),
      interestId: groupId,
      title: data.title.trim(),
      date: data.date,
      time: data.time,
      place: data.place.trim(),
      details: data.details.trim(),
      goingCount: 1,
      userGoing: true,
      isHost: true,
      isOpen: data.isOpen ?? false,
      isNew: false,
    };
    group.gatherings = [...group.gatherings, gathering];
    this.write(groups);
    return gathering;
  }

  async joinGathering(groupId: string, gatheringId: string): Promise<boolean> {
    return this.updateGathering(groupId, gatheringId, (gathering) => {
      if (gathering.userGoing) return;
      gathering.userGoing = true;
      gathering.goingCount++;
    });
  }

  async leaveGathering(groupId: string, gatheringId: string): Promise<boolean> {
    return this.updateGathering(groupId, gatheringId, (gathering) => {
      if (!gathering.userGoing) return;
      gathering.userGoing = false;
      gathering.goingCount = Math.max(0, gathering.goingCount - 1);
    });
  }

  async cancelGathering(groupId: string, gatheringId: string): Promise<boolean> {
    const groups = this.read();
    const group = groups.find((item) => item.id === groupId);
    const gathering = group?.gatherings.find((item) => item.id === gatheringId);
    if (!group || !gathering?.isHost) return false;
    group.gatherings = group.gatherings.filter((item) => item.id !== gatheringId);
    this.write(groups);
    return true;
  }

  async loadPendingCommunities(): Promise<InterestCommunityReview[] | null> {
    return null;
  }

  async reviewCommunity(_id: string, _action: 'approve' | 'reject'): Promise<boolean> {
    return false;
  }

  async loadReports(): Promise<InterestReport[] | null> {
    return null;
  }

  async reviewReport(_id: string, _action: 'dismiss' | 'suspend'): Promise<boolean> {
    return false;
  }

  async loadUpcomingGatherings(): Promise<InterestGatheringPreview[] | null> {
    const today = new Date().toISOString().slice(0, 10);
    return this.read()
      .flatMap((group) => group.gatherings
        .filter((gathering) => gathering.isOpen && gathering.date >= today)
        .map((gathering): InterestGatheringPreview => ({
          id: gathering.id,
          interestId: group.id,
          interestName: group.name,
          interestEmoji: group.emoji,
          title: gathering.title,
          date: gathering.date,
          time: gathering.time,
          place: gathering.place,
          details: gathering.details,
          goingCount: gathering.goingCount,
        })))
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  }

  private read(): InterestGroup[] {
    const fresh = (): InterestGroup[] => structuredClone(DEFAULT_GROUPS) as InterestGroup[];
    if (typeof localStorage === 'undefined') return fresh();
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return fresh();
    try {
      const parsed = JSON.parse(saved) as InterestGroup[];
      if (!Array.isArray(parsed)) return fresh();
      return parsed.map((group) => ({ ...group, communities: group.communities ?? [], gatherings: group.gatherings ?? [] }));
    } catch {
      return fresh();
    }
  }

  private write(groups: InterestGroup[]): void {
    if (typeof localStorage !== 'undefined') localStorage.setItem(STORAGE_KEY, JSON.stringify(groups));
  }

  private update(groupId: string, change: (group: InterestGroup) => void): boolean {
    const groups = this.read();
    const group = groups.find((item) => item.id === groupId);
    if (!group) return false;
    change(group);
    this.write(groups);
    return true;
  }

  private updateGathering(groupId: string, gatheringId: string, change: (gathering: InterestGathering) => void): boolean {
    const groups = this.read();
    const gathering = groups.find((item) => item.id === groupId)?.gatherings.find((item) => item.id === gatheringId);
    if (!gathering) return false;
    change(gathering);
    this.write(groups);
    return true;
  }

  /** 32 hex-символа: такой формат ожидают deep-link `gathering_<id>` и проверка в App. */
  private newId(): string {
    return crypto.randomUUID().replace(/-/g, '');
  }
}
