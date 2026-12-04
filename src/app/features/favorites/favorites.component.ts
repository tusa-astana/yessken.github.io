import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../core/services/favorites.service';
import { DataService } from '../../core/services/data.service';
import { I18nService } from '../../core/services/i18n.service';
import { EmptyStateComponent } from '../../core/components/empty-state.component';
import type { EventItem } from '../../core/types/event.model';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink, EmptyStateComponent],
  template: `
    <div class="favorites-page">
      <header class="page-header">
        <h1>❤️ {{ i18n.t('nav.favorites') || 'Мои избранные' }}</h1>
        <p>{{ favoriteCount() }} событий сохранено</p>
      </header>

      @if (favoriteEvents().length === 0) {
        <app-empty-state
          icon="📌"
          title="Нет избранных событий"
          description="Нажимайте на сердечко, чтобы сохранить интересующие вас события"
          actionLink="/events"
          actionLabel="Смотреть события"
        />
      } @else {
        <div class="favorites-grid">
          @for (event of favoriteEvents(); track event.id) {
            <a [routerLink]="['/events', event.id]" class="favorite-card">
              <div class="card-image">
                @if (event.imageUrl) {
                  <img [src]="event.imageUrl" [alt]="event.title" />
                } @else {
                  <div class="image-placeholder">📅</div>
                }
              </div>
              <div class="card-info">
                <h3>{{ event.title }}</h3>
                <p class="date">{{ event.date }} · {{ event.time }}</p>
                <p class="place">📍 {{ event.place }}</p>
                <div class="card-footer">
                  <span class="price">{{ getPriceLabel(event) }}</span>
                  <button
                    type="button"
                    class="remove-btn"
                    (click)="removeFavorite(event.id, $event)"
                    aria-label="Удалить из избранного"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </a>
          }
        </div>

        @if (favoriteCount() > 0) {
          <div class="favorites-actions">
            <button type="button" class="clear-btn" (click)="clearAll()">
              Очистить все избранные
            </button>
          </div>
        }
      }
    </div>
  `,
  styles: [`
    .favorites-page {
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

    .favorites-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .favorite-card {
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

    .favorite-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      border-color: var(--tg-button);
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

    .favorite-card:hover .card-image img {
      transform: scale(1.05);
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

    .date {
      margin: 0 0 0.3rem;
      color: var(--tg-muted);
      font-size: 0.85rem;
    }

    .place {
      margin: 0 0 auto;
      color: var(--tg-muted);
      font-size: 0.85rem;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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

    .remove-btn {
      width: 28px;
      height: 28px;
      border: none;
      background: rgba(244, 67, 54, 0.1);
      color: #f44336;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.2s;
      display: grid;
      place-items: center;
      font-weight: bold;
    }

    .remove-btn:hover {
      background: rgba(244, 67, 54, 0.2);
      transform: scale(1.1);
    }

    .favorites-actions {
      display: flex;
      justify-content: center;
      gap: 1rem;
      padding-top: 2rem;
      border-top: 1px solid var(--tg-line);
    }

    .clear-btn {
      padding: 0.75rem 2rem;
      border: 1px solid var(--tg-line);
      background: var(--tg-surface);
      color: var(--tg-muted);
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s;
    }

    .clear-btn:hover {
      border-color: #f44336;
      color: #f44336;
      background: rgba(244, 67, 54, 0.05);
    }

    @media (max-width: 768px) {
      .favorites-grid {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 1rem;
      }

      .page-header h1 {
        font-size: 1.5rem;
      }
    }

    :host-context(.dark-theme) {
      --tg-line: rgba(190, 211, 232, 0.18);
    }
  `]
})
export class FavoritesComponent {
  protected readonly i18n = inject(I18nService);
  private readonly favorites = inject(FavoritesService);
  private readonly data = inject(DataService);

  private allEvents = signal<EventItem[]>([]);

  favoriteEvents = computed(() => {
    const favIds = this.favorites.favorites();
    return this.allEvents().filter(event => favIds.has(event.id));
  });

  favoriteCount = computed(() => this.favoriteEvents().length);

  constructor() {
    this.data.getEvents().subscribe(events => {
      this.allEvents.set(events);
    });
  }

  getPriceLabel(event: EventItem): string {
    if (event.price && event.price > 0) return `${event.price} ₸`;
    if (event.price === 0) return 'Бесплатно';
    return 'Уточнить';
  }

  removeFavorite(eventId: string, e: Event): void {
    e.preventDefault();
    this.favorites.toggle(eventId);
  }

  clearAll(): void {
    if (confirm('Удалить все избранные события?')) {
      this.favorites.clear();
    }
  }
}
