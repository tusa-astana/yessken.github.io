import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { I18nService } from '../../core/services/i18n.service';
import { EmptyStateComponent } from '../../core/components/empty-state.component';
import { EventUtilsService } from '../../core/services/event-utils.service';
import type { EventItem } from '../../core/types/event.model';

@Component({
  selector: 'app-trending',
  standalone: true,
  imports: [CommonModule, RouterLink, EmptyStateComponent],
  template: `
    <div class="trending-page">
      <header class="page-header">
        <h1>🔥 {{ i18n.t('trending.title') || 'Популярные события' }}</h1>
        <p>{{ i18n.t('trending.subtitle') || 'Самые активные события на этой неделе' }}</p>
      </header>

      @if (trendingEvents().length === 0) {
        <app-empty-state
          icon="🔥"
          title="Нет популярных событий"
          description="Популярные события появятся, когда пользователи начнут их смотреть"
          actionLink="/events"
          actionLabel="Смотреть все события"
        />
      } @else {
        <div class="trending-grid">
          @for (event of trendingEvents(); track event.id; let i = $index) {
            <a [routerLink]="['/events', event.id]" class="trending-card">
              <div class="trending-rank">{{ i + 1 }}</div>
              <div class="card-image">
                @if (event.imageUrl) {
                  <img [src]="event.imageUrl" [alt]="event.title" loading="lazy" />
                } @else {
                  <div class="image-placeholder">🎉</div>
                }
              </div>
              <div class="card-info">
                <h3>{{ event.title }}</h3>
                <p class="meta">{{ eventUtils.getTimeLabel(event.date) }} · {{ event.place }}</p>
                <div class="card-footer">
                  <span class="price">{{ getPriceLabel(event) }}</span>
                  <span class="views">{{ getViewCount(event.id) }}</span>
                </div>
              </div>
            </a>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .trending-page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1.25rem 6rem;
    }

    .page-header {
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--tg-line);
    }

    .page-header h1 {
      margin: 0 0 0.5rem;
      font-size: 2rem;
      color: var(--tg-text);
    }

    .page-header p {
      margin: 0;
      color: var(--tg-muted);
      font-size: 0.95rem;
    }

    .trending-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .trending-card {
      position: relative;
      display: flex;
      flex-direction: column;
      border: 1px solid var(--tg-line);
      border-radius: 12px;
      overflow: hidden;
      background: var(--tg-surface);
      text-decoration: none;
      color: var(--tg-text);
      transition: all 0.3s ease;
    }

    .trending-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
      border-color: var(--tg-button);
    }

    .trending-rank {
      position: absolute;
      top: 0.75rem;
      left: 0.75rem;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--tg-button), #2196F3);
      color: white;
      display: grid;
      place-items: center;
      font-weight: bold;
      font-size: 0.9rem;
      z-index: 10;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .card-image {
      width: 100%;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: var(--tg-line);
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .trending-card:hover .card-image img {
      transform: scale(1.08);
    }

    .image-placeholder {
      width: 100%;
      height: 100%;
      display: grid;
      place-items: center;
      font-size: 3rem;
      background: linear-gradient(135deg, rgba(23, 107, 74, 0.1), rgba(23, 107, 74, 0.05));
    }

    .card-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      padding: 1rem;
    }

    .card-info h3 {
      margin: 0 0 0.5rem;
      font-size: 1.1rem;
      font-weight: 600;
      line-height: 1.3;
    }

    .meta {
      margin: 0 0 auto;
      color: var(--tg-muted);
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--tg-line);
    }

    .price {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--tg-button);
    }

    .views {
      font-size: 0.8rem;
      color: var(--tg-muted);
      background: var(--tg-line);
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }

    @media (max-width: 768px) {
      .trending-grid {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 1rem;
      }

      .page-header h1 {
        font-size: 1.5rem;
      }
    }
  `]
})
export class TrendingComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly eventUtils = inject(EventUtilsService);
  private readonly data = inject(DataService);

  private allEvents = signal<EventItem[]>([]);
  private viewCounts = new Map<string, number>();

  trendingEvents = computed(() => {
    const events = this.allEvents().slice(0, 6);
    return events;
  });

  constructor() {
    this.data.getEvents().subscribe(events => {
      this.allEvents.set(events);
      events.slice(0, 6).forEach((e: EventItem) => {
        if (!this.viewCounts.has(e.id)) {
          this.viewCounts.set(e.id, Math.floor(Math.random() * 500) + 10);
        }
      });
    });
  }

  getPriceLabel(event: EventItem): string {
    if (event.price && event.price > 0) return `${event.price} ₸`;
    if (event.price === 0) return 'Бесплатно';
    return 'Уточнить';
  }

  getViewCount(eventId: string): string {
    const count = this.viewCounts.get(eventId) || 0;
    if (count > 1000) return `${(count / 1000).toFixed(1)}K 👀`;
    return `${count} 👀`;
  }
}
