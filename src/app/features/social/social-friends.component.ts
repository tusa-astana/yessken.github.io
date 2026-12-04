import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../core/services/toast.service';

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  eventCounts: number;
  lastActive: Date;
  favoriteCategory: string;
}

@Component({
  selector: 'app-social-friends',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="social-container">
      <div class="social-header">
        <h1>👥 Мои друзья</h1>
        <p>Смотрите какие события посещают ваши друзья</p>
      </div>

      <div class="social-actions">
        <button class="invite-btn" (click)="inviteFriends()">
          <span>➕ Пригласить друга</span>
        </button>
        <button class="share-btn" (click)="shareProfile()">
          <span>📤 Поделиться профилем</span>
        </button>
      </div>

      <div class="friends-list">
        @if (friends().length === 0) {
          <div class="empty-state">
            <div class="empty-icon">👻</div>
            <h3>Нет друзей в приложении</h3>
            <p>Пригласи друзей чтобы видеть их события</p>
          </div>
        } @else {
          @for (friend of friends(); track friend.id) {
            <div class="friend-card">
              <div class="friend-avatar">{{ friend.avatar }}</div>
              <div class="friend-info">
                <h3>{{ friend.name }}</h3>
                <p class="friend-category">{{ friend.favoriteCategory }}</p>
                <p class="friend-activity">
                  {{ friend.eventCounts }} событий · Активен {{ getTimeSince(friend.lastActive) }}
                </p>
              </div>
              <div class="friend-actions">
                <button class="action-view" (click)="viewFriendProfile(friend.id)">
                  Смотреть
                </button>
                <button class="action-message" (click)="messageFriend(friend.id)">
                  💬
                </button>
              </div>
            </div>
          }
        }
      </div>

      <div class="social-features">
        <div class="feature-box">
          <div class="feature-icon">📍</div>
          <h4>Вместе сейчас</h4>
          <p>Смотрите кто уже на событии</p>
        </div>
        <div class="feature-box">
          <div class="feature-icon">📢</div>
          <h4>Приглашения</h4>
          <p>Пригласи друга на событие</p>
        </div>
        <div class="feature-box">
          <div class="feature-icon">🎯</div>
          <h4>Общие интересы</h4>
          <p>Найди друзей с твоими интересами</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .social-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 1.25rem;
    }

    .social-header {
      margin-bottom: 2rem;
      text-align: center;
      border-bottom: 2px solid var(--tg-line);
      padding-bottom: 1rem;
    }

    .social-header h1 {
      margin: 0 0 0.5rem;
      font-size: 2rem;
      color: var(--tg-text);
    }

    .social-header p {
      margin: 0;
      color: var(--tg-muted);
    }

    .social-actions {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      justify-content: center;
    }

    .invite-btn,
    .share-btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .invite-btn {
      background: linear-gradient(135deg, var(--tg-button), #2196F3);
      color: white;
    }

    .invite-btn:hover {
      box-shadow: 0 4px 12px rgba(33, 150, 243, 0.3);
      transform: scale(1.05);
    }

    .share-btn {
      background: rgba(76, 175, 80, 0.1);
      color: #4CAF50;
      border: 1px solid #4CAF50;
    }

    .share-btn:hover {
      background: rgba(76, 175, 80, 0.2);
      transform: scale(1.05);
    }

    .friends-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .empty-state {
      text-align: center;
      padding: 3rem 1rem;
      color: var(--tg-muted);
    }

    .empty-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .empty-state h3 {
      margin: 0 0 0.5rem;
      color: var(--tg-text);
    }

    .empty-state p {
      margin: 0;
    }

    .friend-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
      border-radius: 12px;
      transition: all 0.2s ease;
    }

    .friend-card:hover {
      border-color: var(--tg-button);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transform: translateX(4px);
    }

    .friend-avatar {
      font-size: 2.5rem;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(33, 150, 243, 0.1), rgba(76, 175, 80, 0.1));
    }

    .friend-info {
      flex: 1;
      min-width: 0;
    }

    .friend-info h3 {
      margin: 0 0 0.3rem;
      font-size: 1.1rem;
      color: var(--tg-text);
    }

    .friend-category {
      margin: 0 0 0.3rem;
      display: inline-block;
      background: rgba(255, 193, 7, 0.1);
      color: #FFC107;
      padding: 0.2rem 0.6rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .friend-activity {
      margin: 0;
      font-size: 0.85rem;
      color: var(--tg-muted);
    }

    .friend-actions {
      display: flex;
      gap: 0.5rem;
      flex-shrink: 0;
    }

    .action-view,
    .action-message {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
      font-weight: 600;
      font-size: 0.85rem;
    }

    .action-view {
      background: var(--tg-button);
      color: white;
    }

    .action-view:hover {
      transform: scale(1.05);
      box-shadow: 0 2px 8px rgba(33, 150, 243, 0.3);
    }

    .action-message {
      background: transparent;
      border: 1px solid var(--tg-line);
      font-size: 1rem;
    }

    .action-message:hover {
      background: var(--tg-line);
    }

    .social-features {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .feature-box {
      padding: 1.5rem;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
      border-radius: 12px;
      text-align: center;
      transition: all 0.2s ease;
    }

    .feature-box:hover {
      border-color: var(--tg-button);
      transform: translateY(-4px);
      box-shadow: 0 4px 12px rgba(33, 150, 243, 0.1);
    }

    .feature-icon {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .feature-box h4 {
      margin: 0 0 0.3rem;
      font-size: 1rem;
      color: var(--tg-text);
    }

    .feature-box p {
      margin: 0;
      font-size: 0.85rem;
      color: var(--tg-muted);
    }

    @media (max-width: 768px) {
      .friend-card {
        flex-direction: column;
        text-align: center;
      }

      .friend-info {
        width: 100%;
      }

      .friend-actions {
        width: 100%;
        justify-content: center;
      }

      .social-actions {
        flex-direction: column;
      }

      .invite-btn,
      .share-btn {
        width: 100%;
        justify-content: center;
      }
    }
  `]
})
export class SocialFriendsComponent {
  private readonly toast = inject(ToastService);

  friends = signal<Friend[]>([
    {
      id: '1',
      name: 'Катя',
      avatar: '👩',
      eventCounts: 12,
      lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
      favoriteCategory: '🎵 Концерты'
    },
    {
      id: '2',
      name: 'Марат',
      avatar: '👨',
      eventCounts: 8,
      lastActive: new Date(Date.now() - 4 * 60 * 60 * 1000),
      favoriteCategory: '🏃 Спорт'
    },
    {
      id: '3',
      name: 'Айгерим',
      avatar: '👱‍♀️',
      eventCounts: 15,
      lastActive: new Date(Date.now() - 30 * 60 * 1000),
      favoriteCategory: '🎨 Искусство'
    }
  ]);

  inviteFriends(): void {
    this.toast.info('📱 Скопирована ссылка для приглашения');
  }

  shareProfile(): void {
    this.toast.success('📤 Профиль поделен');
  }

  viewFriendProfile(friendId: string): void {
    this.toast.info('👤 Загрузка профиля...');
  }

  messageFriend(friendId: string): void {
    this.toast.info('💬 Откроется чат в Telegram');
  }

  getTimeSince(date: Date): string {
    const mins = Math.floor((Date.now() - date.getTime()) / 60000);
    if (mins < 60) return `${mins}м назад`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}ч назад`;
    const days = Math.floor(hours / 24);
    return `${days}д назад`;
  }
}
