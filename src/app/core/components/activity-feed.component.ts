import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivityFeedService } from '../../core/services/activity-feed.service';

@Component({
  selector: 'app-activity-feed',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="activity-feed">
      <div class="feed-header">
        <h3>🔥 Сейчас происходит</h3>
      </div>
      <div class="feed-items">
        @for (activity of feed.getRecentActivity(); track activity.id) {
          <div class="feed-item" [class]="activity.type">
            <div class="feed-avatar">{{ activity.avatar }}</div>
            <div class="feed-content">
              <p class="feed-message">{{ activity.message }}</p>
              <p class="feed-time">{{ getTimeAgo(activity.timestamp) }}</p>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .activity-feed {
      background: var(--tg-surface);
      border-radius: 12px;
      padding: 1rem;
      margin-bottom: 1.5rem;
      border: 1px solid var(--tg-line);
    }

    .feed-header {
      margin-bottom: 1rem;
    }

    .feed-header h3 {
      margin: 0;
      font-size: 1rem;
      color: var(--tg-text);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .feed-items {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .feed-item {
      display: flex;
      gap: 0.75rem;
      padding: 0.75rem;
      background: var(--tg-bg);
      border-radius: 8px;
      transition: all 0.2s ease;
      border-left: 3px solid var(--tg-button);
      animation: slideIn 0.3s ease-out;
    }

    .feed-item.view {
      border-left-color: #2196F3;
    }

    .feed-item.favorite {
      border-left-color: #f44336;
    }

    .feed-item.share {
      border-left-color: #4CAF50;
    }

    .feed-item.join {
      border-left-color: #FFC107;
    }

    .feed-item:hover {
      background: var(--tg-line);
      transform: translateX(4px);
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(-10px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .feed-avatar {
      font-size: 1.5rem;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(33, 150, 243, 0.1);
    }

    .feed-content {
      flex: 1;
      min-width: 0;
    }

    .feed-message {
      margin: 0 0 0.25rem;
      font-size: 0.9rem;
      color: var(--tg-text);
      font-weight: 500;
      word-break: break-word;
    }

    .feed-time {
      margin: 0;
      font-size: 0.75rem;
      color: var(--tg-muted);
    }

    @media (max-width: 768px) {
      .activity-feed {
        margin-bottom: 1rem;
        padding: 0.75rem;
      }

      .feed-item {
        padding: 0.5rem;
      }

      .feed-avatar {
        width: 28px;
        height: 28px;
      }

      .feed-message {
        font-size: 0.85rem;
      }
    }
  `]
})
export class ActivityFeedComponent {
  protected feed = inject(ActivityFeedService);

  getTimeAgo(date: Date): string {
    const mins = Math.floor((Date.now() - date.getTime()) / 60000);
    if (mins < 1) return 'сейчас';
    if (mins < 60) return `${mins}м назад`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}ч назад`;
    return `${Math.floor(hours / 24)}д назад`;
  }
}
