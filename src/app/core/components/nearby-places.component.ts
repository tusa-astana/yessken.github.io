import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';
import { I18nService } from '../services/i18n.service';
import { MockDataService } from '../services/mock-data.service';
import type { EventItem } from '../types/event.model';

interface District {
  name: string;
  emoji: string;
  lat: number;
  lng: number;
  events: EventItem[];
}

@Component({
  selector: 'app-nearby-places',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="nearby-container">
      <h2 class="nearby-title">📍 Поблизости в районе</h2>
      <p class="nearby-subtitle">События в твоём районе Астаны</p>

      <div class="district-tabs">
        @for (district of districts; track district.name) {
          <button
            class="district-tab"
            [class.active]="selectedDistrict === district.name"
            (click)="selectDistrict(district.name)">
            {{ district.emoji }} {{ district.name }}
          </button>
        }
      </div>

      <div class="district-events">
        @if (selectedDistrictData) {
          <h3 class="district-name">{{ selectedDistrictData.emoji }} {{ selectedDistrictData.name }}</h3>

          @if (selectedDistrictData.events.length > 0) {
            <div class="events-grid">
              @for (event of selectedDistrictData.events; track event.id) {
                <a [href]="'/events/' + event.id" class="event-card" [class.hot]="event.isHot">
                  @if (event.isHot) {
                    <div class="hot-badge">🔥 HOT</div>
                  }
                  <div class="event-image">
                    <img [src]="event.imageUrl" [alt]="event.title" />
                  </div>
                  <div class="event-info">
                    <h4>{{ event.title }}</h4>
                    <p class="time">⏰ {{ event.time }} • {{ event.date }}</p>
                    <p class="place">📍 {{ event.place }}</p>
                    <p class="price">💰 {{ event.price === 0 ? 'Бесплатно' : event.price + ' ₸' }}</p>
                  </div>
                </a>
              }
            </div>
          } @else {
            <p class="no-events">В этом районе нет событий на сегодня 😔</p>
          }
        }
      </div>
    </div>
  `,
  styles: [`
    .nearby-container {
      max-width: 1200px;
      margin: 2rem auto;
      padding: 0 1.25rem;
    }

    .nearby-title {
      margin: 0 0 0.5rem;
      font-size: clamp(1.5rem, 4vw, 2rem);
      font-weight: 800;
      color: var(--tg-text);
    }

    .nearby-subtitle {
      margin: 0 0 1.5rem;
      color: var(--tg-muted);
      font-size: 0.95rem;
    }

    .district-tabs {
      display: flex;
      gap: 0.75rem;
      overflow-x: auto;
      padding-bottom: 1rem;
      margin-bottom: 1.5rem;
      -webkit-overflow-scrolling: touch;
    }

    .district-tab {
      flex-shrink: 0;
      padding: 0.75rem 1.25rem;
      border: 2px solid var(--tg-line);
      border-radius: 999px;
      background: var(--tg-surface);
      color: var(--tg-text);
      cursor: pointer;
      font-weight: 600;
      font-size: 0.95rem;
      transition: all 0.3s ease;
      white-space: nowrap;
    }

    .district-tab:hover {
      border-color: var(--tg-button);
      color: var(--tg-button);
      transform: translateY(-2px);
    }

    .district-tab.active {
      background: var(--tg-button);
      color: var(--tg-button-text);
      border-color: var(--tg-button);
    }

    .district-name {
      margin: 0 0 1.25rem;
      font-size: 1.3rem;
      color: var(--tg-text);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .events-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.25rem;
    }

    .event-card {
      display: flex;
      flex-direction: column;
      border: 1px solid var(--tg-line);
      border-radius: 12px;
      overflow: hidden;
      background: var(--tg-surface);
      text-decoration: none;
      color: inherit;
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      position: relative;
      cursor: pointer;
    }

    .event-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
      border-color: var(--tg-button);
    }

    .event-card.hot {
      border-color: #ff6b35;
      box-shadow: 0 0 20px rgba(255, 107, 53, 0.2);
    }

    .event-card.hot:hover {
      box-shadow: 0 12px 32px rgba(255, 107, 53, 0.3);
    }

    .hot-badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: linear-gradient(135deg, #ff6b35, #f7931e);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 999px;
      font-weight: 800;
      font-size: 0.85rem;
      z-index: 10;
      animation: pulse-hot 2s ease-in-out infinite;
    }

    @keyframes pulse-hot {
      0%, 100% { transform: scale(1); box-shadow: 0 0 10px rgba(255, 107, 53, 0.4); }
      50% { transform: scale(1.05); box-shadow: 0 0 20px rgba(255, 107, 53, 0.8); }
    }

    .event-image {
      position: relative;
      aspect-ratio: 16 / 9;
      overflow: hidden;
      background: var(--tg-line);
    }

    .event-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }

    .event-card:hover .event-image img {
      transform: scale(1.1);
    }

    .event-info {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      flex: 1;
      gap: 0.5rem;
    }

    .event-info h4 {
      margin: 0;
      font-size: 1.05rem;
      font-weight: 700;
      line-height: 1.3;
      color: var(--tg-text);
    }

    .event-info p {
      margin: 0;
      font-size: 0.85rem;
      color: var(--tg-muted);
    }

    .time, .place {
      font-size: 0.8rem;
    }

    .price {
      margin-top: auto;
      font-weight: 700;
      color: var(--tg-button);
      font-size: 0.95rem;
    }

    .no-events {
      text-align: center;
      padding: 2rem;
      color: var(--tg-muted);
      font-size: 1rem;
    }

    @media (max-width: 768px) {
      .events-grid {
        grid-template-columns: 1fr;
      }

      .district-tabs {
        gap: 0.5rem;
      }

      .district-tab {
        padding: 0.6rem 1rem;
        font-size: 0.85rem;
      }
    }
  `]
})
export class NearbyPlacesComponent {
  protected data = inject(DataService);
  protected mock = inject(MockDataService);
  protected i18n = inject(I18nService);

  selectedDistrict = 'Мангилик Ел & Нурлы';
  districts: District[] = [];
  selectedDistrictData: District | null = null;

  constructor() {
    this.initializeDistricts();
    this.selectDistrict(this.selectedDistrict);
  }

  private initializeDistricts(): void {
    const events = this.mock.getEvents();

    // Определяем районы Астаны по координатам
    const districtsData: Record<string, { name: string; emoji: string; lat: number; lng: number; latRange: [number, number]; lngRange: [number, number] }> = {
      'Мангилик Ел & Нурлы': {
        name: 'Мангилик Ел & Нурлы', emoji: '🏙️', lat: 51.1600, lng: 71.4650,
        latRange: [51.1500, 51.1750], lngRange: [71.4500, 71.4800]
      },
      'Центр города': {
        name: 'Центр города', emoji: '🌟', lat: 51.1300, lng: 71.4350,
        latRange: [51.1200, 51.1400], lngRange: [71.4250, 71.4450]
      },
      'Парки & Развлечения': {
        name: 'Парки & Развлечения', emoji: '🌳', lat: 51.1250, lng: 71.4305,
        latRange: [51.1100, 51.1400], lngRange: [71.4100, 71.4500]
      },
      'Спорт & Стадионы': {
        name: 'Спорт & Стадионы', emoji: '⚽', lat: 51.0900, lng: 71.5100,
        latRange: [51.0800, 51.1100], lngRange: [71.4800, 71.5400]
      },
      'ТЦ Nurly Bulvar': {
        name: 'ТЦ Nurly Bulvar', emoji: '🛍️', lat: 51.1706, lng: 71.4487,
        latRange: [51.1650, 51.1800], lngRange: [71.4400, 71.4600]
      },
    };

    this.districts = Object.entries(districtsData).map(([key, data]) => ({
      name: data.name,
      emoji: data.emoji,
      lat: data.lat,
      lng: data.lng,
      events: events.filter((e: EventItem) =>
        e.lat >= data.latRange[0] && e.lat <= data.latRange[1] &&
        e.lng >= data.lngRange[0] && e.lng <= data.lngRange[1]
      ).sort((a: EventItem, b: EventItem) => {
        // Hot события сверху
        if (a.isHot && !b.isHot) return -1;
        if (!a.isHot && b.isHot) return 1;
        // По времени
        return a.date.localeCompare(b.date) || a.time.localeCompare(b.time);
      })
    }));
  }

  selectDistrict(districtName: string): void {
    this.selectedDistrict = districtName;
    this.selectedDistrictData = this.districts.find(d => d.name === districtName) || null;
  }
}
