import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { ToastService } from '../../core/services/toast.service';
import { LiveActivityService } from '../../core/services/live-activity.service';
import type { EventItem } from '../../core/types/event.model';

@Component({
  selector: 'app-discover-mode',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="discover-container">
      <div class="discover-header">
        <h1>🔍 Discover</h1>
        <p>Swipe или кликай через события</p>
      </div>

      @if (currentEvent()) {
        <div class="discover-card" [@.disabled]="true">
          <div class="card-image">
            @if (currentEvent()!.imageUrl) {
              <img [src]="currentEvent()!.imageUrl" [alt]="currentEvent()!.title" />
            } @else {
              <div class="image-placeholder">🎪</div>
            }
            <div class="card-overlay">
              <div class="live-badge">
                👀 {{ getActivityCount() }} смотрят
              </div>
            </div>
          </div>

          <div class="card-info">
            <h2>{{ currentEvent()!.title }}</h2>
            <div class="event-meta">
              <span>📅 {{ currentEvent()!.date }}</span>
              <span>⏰ {{ currentEvent()!.time }}</span>
              <span>📍 {{ currentEvent()!.place }}</span>
            </div>
            <div class="card-category">{{ currentEvent()!.category }}</div>
            <p class="card-description">
              {{ currentEvent()!.description || 'Интересное событие в Астане' }}
            </p>
          </div>

          <div class="discover-actions">
            <button class="action-skip" (click)="skipEvent()" title="Пропустить">
              <span>✕</span>
              <span>Пропустить</span>
            </button>
            <button class="action-like" (click)="likeEvent()" title="Нравится">
              <span>❤️</span>
              <span>Нравится</span>
            </button>
            <a [routerLink]="currentEvent() ? ['/events', currentEvent()!.id] : null" class="action-details" title="Подробнее">
              <span>→</span>
              <span>Подробнее</span>
            </a>
          </div>
        </div>

        <div class="discover-stats">
          <span>{{ currentIndex() + 1 }} / {{ allEvents.length }}</span>
        </div>
      } @else {
        <div class="discover-empty">
          <div class="empty-icon">✨</div>
          <h2>Просмотрены все события!</h2>
          <p>Вернись позже для новых событий</p>
          <a routerLink="/analytics" class="cta-button">📊 Смотреть статистику</a>
        </div>
      }
    </div>
  `,
  styles: [`
    .discover-container {
      max-width: 500px;
      margin: 0 auto;
      height: 100vh;
      display: flex;
      flex-direction: column;
      padding: 1rem;
      overflow: hidden;
    }

    .discover-header {
      text-align: center;
      padding: 1rem 0;
      border-bottom: 1px solid var(--tg-line);
    }

    .discover-header h1 {
      margin: 0;
      font-size: 1.5rem;
      color: var(--tg-text);
    }

    .discover-header p {
      margin: 0.5rem 0 0;
      color: var(--tg-muted);
      font-size: 0.9rem;
    }

    .discover-card {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: var(--tg-surface);
      border-radius: 16px;
      overflow: hidden;
      margin: 1rem 0;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      animation: slideIn 0.3s ease-out;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .card-image {
      position: relative;
      width: 100%;
      aspect-ratio: 1;
      overflow: hidden;
      background: var(--tg-line);
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .image-placeholder {
      width: 100%;
      height: 100%;
      display: grid;
      place-items: center;
      font-size: 3rem;
      background: linear-gradient(135deg, rgba(255, 193, 7, 0.1), rgba(255, 193, 7, 0.05));
    }

    .card-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(to bottom, rgba(0, 0, 0, 0.3), transparent);
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: 1rem;
    }

    .live-badge {
      background: rgba(0, 0, 0, 0.6);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: bold;
      animation: pulse 2s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 0.8; }
      50% { opacity: 1; }
    }

    .card-info {
      flex: 1;
      padding: 1.5rem;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .card-info h2 {
      margin: 0;
      font-size: 1.3rem;
      color: var(--tg-text);
      line-height: 1.3;
    }

    .event-meta {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      font-size: 0.9rem;
      color: var(--tg-muted);
    }

    .card-category {
      display: inline-block;
      background: rgba(33, 150, 243, 0.1);
      color: var(--tg-button);
      padding: 0.4rem 0.8rem;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 600;
      width: fit-content;
    }

    .card-description {
      margin: 0;
      color: var(--tg-muted);
      font-size: 0.9rem;
      line-height: 1.5;
    }

    .discover-actions {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 0.75rem;
      padding: 1rem;
      border-top: 1px solid var(--tg-line);
      background: var(--tg-bg);
    }

    .discover-actions button,
    .discover-actions a {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 0.75rem;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s ease;
      font-weight: 600;
      font-size: 0.85rem;
    }

    .action-skip {
      background: rgba(244, 67, 54, 0.1);
      color: #f44336;
      border: 1px solid #f44336;
    }

    .action-skip:hover {
      background: rgba(244, 67, 54, 0.2);
      transform: scale(1.05);
    }

    .action-like {
      background: rgba(76, 175, 80, 0.1);
      color: #4CAF50;
      border: 1px solid #4CAF50;
    }

    .action-like:hover {
      background: rgba(76, 175, 80, 0.2);
      transform: scale(1.05);
    }

    .action-details {
      background: linear-gradient(135deg, var(--tg-button), #2196F3);
      color: white;
      border: none;
    }

    .action-details:hover {
      box-shadow: 0 4px 12px rgba(33, 150, 243, 0.3);
      transform: scale(1.05);
    }

    .discover-stats {
      text-align: center;
      padding: 0.5rem;
      color: var(--tg-muted);
      font-size: 0.85rem;
      font-weight: 600;
    }

    .discover-empty {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 2rem;
    }

    .empty-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .discover-empty h2 {
      margin: 0 0 0.5rem;
      font-size: 1.3rem;
      color: var(--tg-text);
    }

    .discover-empty p {
      margin: 0 0 2rem;
      color: var(--tg-muted);
    }

    .cta-button {
      display: inline-block;
      padding: 0.75rem 2rem;
      background: linear-gradient(135deg, var(--tg-button), #2196F3);
      color: white;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.2s ease;
    }

    .cta-button:hover {
      box-shadow: 0 4px 12px rgba(33, 150, 243, 0.3);
      transform: scale(1.05);
    }

    @media (max-width: 600px) {
      .discover-container {
        height: auto;
        min-height: 100vh;
      }

      .discover-card {
        margin: 0.5rem 0;
      }

      .card-image {
        aspect-ratio: 0.75;
      }
    }
  `]
})
export class DiscoverModeComponent {
  private readonly data = inject(DataService);
  private readonly toast = inject(ToastService);
  private readonly activity = inject(LiveActivityService);

  allEvents: EventItem[] = [];
  currentIndex = signal(0);

  currentEvent = (): EventItem | undefined => {
    return this.allEvents[this.currentIndex()];
  };

  constructor() {
    this.data.getEvents().subscribe(events => {
      this.allEvents = events;
      if (this.allEvents.length > 0) {
        this.activity.incrementActivity(this.allEvents[0].id);
      }
    });
  }

  getActivityCount(): number {
    if (!this.currentEvent()) return 0;
    return Math.floor(Math.random() * 100) + 5;
  }

  skipEvent(): void {
    if (this.currentIndex() < this.allEvents.length - 1) {
      this.currentIndex.update(i => i + 1);
      this.toast.info('⏭️ Пропущено');
    }
  }

  likeEvent(): void {
    if (this.currentEvent()) {
      this.toast.success('❤️ Добавлено в избранное!');
      this.skipEvent();
    }
  }
}
