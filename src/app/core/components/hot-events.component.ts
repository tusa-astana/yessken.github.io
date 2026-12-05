import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';
import type { EventItem } from '../types/event.model';

@Component({
  selector: 'app-hot-events',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="hot-events-container">
      <div class="hot-header">
        <h2 class="hot-title">🔥 ЖАРКИЕ события ПРЯМО СЕЙЧАС</h2>
        <p class="hot-subtitle">Не пропусти самые горячие вечеринки и акции дня!</p>
      </div>

      <div class="hot-carousel">
        @for (event of hotEvents; track event.id; let i = $index) {
          <a [href]="'/events/' + event.id" class="hot-card">
            <div class="card-wrapper">
              <div class="card-image">
                <img [src]="event.imageUrl" [alt]="event.title" />
                <div class="fire-animation">🔥</div>
                <div class="card-overlay"></div>
              </div>

              <div class="card-content">
                <div class="card-badge">
                  <span class="badge-pulse">🌟 HOT</span>
                </div>

                <h3 class="card-title">{{ event.title }}</h3>

                <div class="card-meta">
                  <span class="meta-item">⏰ {{ event.time }}</span>
                  <span class="meta-item">📅 {{ event.date }}</span>
                </div>

                <div class="card-location">
                  📍 {{ event.place }}
                </div>

                <div class="card-footer">
                  <span class="card-price">
                    @if (event.price === 0) {
                      Бесплатно
                    } @else if (event.price) {
                      {{ event.price }} ₸
                    } @else {
                      Цена у организатора
                    }
                  </span>
                  <span class="card-going">{{ event.goingCount || 0 }} идут →</span>
                </div>
              </div>

              <div class="animated-corner"></div>
            </div>
          </a>
        }
      </div>

      @if (hotEvents.length === 0) {
        <div class="no-hot-events">
          <p>Сейчас нет горячих событий, но скоро придут новые! 🎉</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .hot-events-container {
      padding: 2rem 0;
      background: linear-gradient(135deg, rgba(255, 107, 53, 0.05), rgba(247, 147, 30, 0.05));
      border-radius: 16px;
    }

    .hot-header {
      text-align: center;
      margin-bottom: 2rem;
      padding: 0 1.25rem;
    }

    .hot-title {
      margin: 0 0 0.5rem;
      font-size: clamp(1.5rem, 5vw, 2.2rem);
      font-weight: 900;
      background: linear-gradient(135deg, #ff6b35, #f7931e);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.5px;
      animation: shimmer 3s ease-in-out infinite;
    }

    @keyframes shimmer {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.8; }
    }

    .hot-subtitle {
      margin: 0;
      color: var(--tg-muted);
      font-size: 1rem;
      font-weight: 500;
    }

    .hot-carousel {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1.5rem;
      padding: 0 1.25rem;
    }

    .hot-card {
      text-decoration: none;
      color: inherit;
      perspective: 1000px;
      cursor: pointer;
    }

    .card-wrapper {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      background: var(--tg-surface);
      border: 2px solid #ff6b35;
      box-shadow: 0 0 25px rgba(255, 107, 53, 0.2);
      transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .hot-card:hover .card-wrapper {
      transform: translateY(-12px) rotateX(5deg);
      box-shadow: 0 20px 50px rgba(255, 107, 53, 0.4);
      border-color: #f7931e;
    }

    .card-image {
      position: relative;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: linear-gradient(135deg, #ff6b35, #f7931e);
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
      filter: brightness(0.95);
    }

    .hot-card:hover .card-image img {
      transform: scale(1.15) rotate(2deg);
      filter: brightness(1);
    }

    .card-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 50%, rgba(255, 107, 53, 0.3));
      animation: pulse-overlay 2s ease-in-out infinite;
    }

    @keyframes pulse-overlay {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.6; }
    }

    .fire-animation {
      position: absolute;
      top: 1rem;
      left: 1rem;
      font-size: 2.5rem;
      animation: float-fire 3s ease-in-out infinite;
      text-shadow: 0 0 10px rgba(255, 107, 53, 0.8);
      z-index: 2;
    }

    @keyframes float-fire {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-10px) scale(1.1); }
    }

    .card-content {
      padding: 1.5rem;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      position: relative;
      z-index: 2;
      background: var(--tg-surface);
    }

    .card-badge {
      display: inline-block;
      width: fit-content;
    }

    .badge-pulse {
      display: inline-block;
      padding: 0.6rem 1.2rem;
      background: linear-gradient(135deg, #ff6b35, #f7931e);
      color: white;
      border-radius: 999px;
      font-weight: 800;
      font-size: 0.9rem;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      animation: pulse-badge 2s ease-in-out infinite;
    }

    @keyframes pulse-badge {
      0%, 100% {
        transform: scale(1);
        box-shadow: 0 0 10px rgba(255, 107, 53, 0.4);
      }
      50% {
        transform: scale(1.08);
        box-shadow: 0 0 25px rgba(255, 107, 53, 0.8);
      }
    }

    .card-title {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 800;
      line-height: 1.3;
      color: var(--tg-text);
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    }

    .card-meta {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      font-size: 0.9rem;
      color: var(--tg-muted);
      font-weight: 500;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .card-location {
      padding: 0.75rem;
      background: rgba(255, 107, 53, 0.1);
      border-radius: 8px;
      font-size: 0.95rem;
      color: var(--tg-text);
      font-weight: 600;
      border-left: 3px solid #ff6b35;
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1rem;
      border-top: 1px solid var(--tg-line);
      margin-top: auto;
    }

    .card-price {
      font-weight: 800;
      font-size: 1.1rem;
      color: #ff6b35;
      text-shadow: 0 0 10px rgba(255, 107, 53, 0.3);
    }

    .card-going {
      font-size: 0.85rem;
      color: var(--tg-button);
      font-weight: 700;
      animation: bounce-arrow 2s ease-in-out infinite;
    }

    @keyframes bounce-arrow {
      0%, 100% { transform: translateX(0); }
      50% { transform: translateX(4px); }
    }

    .animated-corner {
      position: absolute;
      top: 0;
      right: 0;
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #ff6b35, transparent);
      clip-path: polygon(0 0, 100% 0, 100% 100%);
      animation: rotate-corner 4s linear infinite;
      z-index: 1;
      opacity: 0.3;
    }

    @keyframes rotate-corner {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .no-hot-events {
      text-align: center;
      padding: 3rem 1.25rem;
      color: var(--tg-muted);
      font-size: 1.1rem;
    }

    @media (max-width: 768px) {
      .hot-carousel {
        grid-template-columns: 1fr;
        gap: 1rem;
        padding: 0 1rem;
      }

      .hot-title {
        font-size: 1.5rem;
      }

      .card-wrapper {
        border-width: 1px;
      }

      .fire-animation {
        font-size: 2rem;
      }
    }
  `]
})
export class HotEventsComponent {
  protected data = inject(DataService);

  hotEvents: EventItem[] = [];

  constructor() {
    this.loadHotEvents();
  }

  private loadHotEvents(): void {
    this.data.getEvents().subscribe(events => {
      // Show mix of: explicitly hot events + random upcoming events
      const explicitHot = events.filter(e => e.isHot);
      const upcoming = events
        .filter(e => !e.isHot && new Date(e.date) > new Date())
        .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

      // Shuffle upcoming events and take some randomly
      const shuffled = [...upcoming].sort(() => Math.random() - 0.5);

      this.hotEvents = [
        ...explicitHot,
        ...shuffled.slice(0, 5)
      ]
        .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
        .slice(0, 8); // Show up to 8 hot events
    });
  }
}
