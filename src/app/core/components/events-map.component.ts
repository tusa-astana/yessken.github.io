import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, inject, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import type { Subscription } from 'rxjs';
import { DataService } from '../services/data.service';
import type { EventItem } from '../types/event.model';
import * as L from 'leaflet';

const MAP_CATEGORIES: ReadonlyArray<{ value: string; label: string }> = [
  { value: '', label: 'Все' },
  { value: 'концерт', label: '🎸 Концерты' },
  { value: 'вечеринка', label: '🎉 Вечеринки' },
  { value: 'развлечения', label: '🎪 Развлечения' },
];

@Component({
  selector: 'app-events-map',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="map-container">
      <div class="map-header">
        <h2>🗺️ События на карте Астаны</h2>
        <div class="map-controls">
          @for (category of categories; track category.value) {
            <button type="button" class="filter-btn" [class.active]="filterCategory() === category.value" [attr.aria-pressed]="filterCategory() === category.value" (click)="setCategory(category.value)">{{ category.label }}</button>
          }
        </div>
      </div>
      <div #mapElement class="map" id="astana-map" role="region" aria-label="Карта событий"></div>
      <div class="map-legend">
        <div class="legend-item">🔥 Горячие события</div>
        <div class="legend-item">📍 Обычные события</div>
        <div class="legend-item">{{ visibleEvents().length }} событий на карте</div>
      </div>
    </div>
  `,
  styles: [`
    .map-container {
      max-width: 1200px;
      margin: 2rem auto;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    }

    .map-header {
      background: var(--tg-surface);
      padding: 1.5rem;
      border-bottom: 1px solid var(--tg-line);
    }

    .map-header h2 {
      margin: 0 0 1rem;
      font-size: 1.5rem;
      color: var(--tg-text);
    }

    .map-controls {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.6rem 1.2rem;
      border: 2px solid var(--tg-line);
      border-radius: 999px;
      background: var(--tg-bg);
      color: var(--tg-text);
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .filter-btn:hover {
      border-color: var(--tg-button);
      color: var(--tg-button);
    }

    .filter-btn.active {
      background: var(--tg-button);
      color: var(--tg-button-text);
      border-color: var(--tg-button);
    }

    #astana-map {
      width: 100%;
      height: 500px;
      background: linear-gradient(135deg, #e8f4f8, #f0f8ff);
    }

    .map-legend {
      display: flex;
      gap: 2rem;
      padding: 1rem 1.5rem;
      background: var(--tg-bg);
      border-top: 1px solid var(--tg-line);
      flex-wrap: wrap;
      font-size: 0.95rem;
      color: var(--tg-text);
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-weight: 500;
    }

    @media (max-width: 768px) {
      #astana-map {
        height: 400px;
      }

      .map-controls {
        gap: 0.5rem;
      }

      .filter-btn {
        padding: 0.5rem 1rem;
        font-size: 0.9rem;
      }

      .map-legend {
        gap: 1rem;
        font-size: 0.85rem;
      }
    }
  `]
})
export class EventsMapComponent implements OnInit, AfterViewInit, OnDestroy {
  protected data = inject(DataService);
  private readonly router = inject(Router);
  private readonly mapElement = viewChild<ElementRef<HTMLElement>>('mapElement');

  readonly categories = MAP_CATEGORIES;
  filterCategory = signal<string>('');
  visibleEvents = signal<EventItem[]>([]);
  private allEvents: EventItem[] = [];
  private map: L.Map | null = null;
  private markers: Map<string, L.Marker> = new Map();
  private initTimer: ReturnType<typeof setTimeout> | null = null;
  private subscription?: Subscription;

  ngOnInit(): void {
    this.subscription = this.data.getEvents().subscribe((events) => {
      this.allEvents = events.filter((event) => Number.isFinite(event.lat) && Number.isFinite(event.lng) && (event.lat || event.lng));
      this.applyFilter();
    });
  }

  ngAfterViewInit(): void {
    // Даём контейнеру получить размеры, иначе Leaflet рассчитает карту неверно.
    this.initTimer = setTimeout(() => this.initMap(), 100);
  }

  ngOnDestroy(): void {
    if (this.initTimer) clearTimeout(this.initTimer);
    this.subscription?.unsubscribe();
    this.map?.remove();
    this.map = null;
    this.markers.clear();
  }

  setCategory(category: string): void {
    this.filterCategory.set(category);
    this.applyFilter();
  }

  private applyFilter(): void {
    const category = this.filterCategory();
    const filtered = category ? this.allEvents.filter((event) => event.category === category) : this.allEvents;
    this.visibleEvents.set(filtered);
    this.updateMarkers(filtered);
  }

  private initMap(): void {
    const container = this.mapElement()?.nativeElement;
    if (this.map || !container) return;

    // Координаты центра Астаны
    this.map = L.map(container).setView([51.1694, 71.4491], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19,
    }).addTo(this.map);

    this.updateMarkers(this.visibleEvents());
  }

  private updateMarkers(events: EventItem[]): void {
    const map = this.map;
    if (!map) return;

    this.markers.forEach((marker) => map.removeLayer(marker));
    this.markers.clear();

    events.forEach((event) => {
      const marker = L.marker([event.lat, event.lng], { icon: this.createIcon(event) }).addTo(map);
      marker.bindPopup(this.createPopup(event));
      this.markers.set(event.id, marker);
    });
  }

  /** Popup собирается из DOM-узлов: название и место приходят от организаторов и не должны попадать в HTML как есть. */
  private createPopup(event: EventItem): HTMLElement {
    const root = document.createElement('div');
    root.className = 'event-popup';
    const addLine = (tag: string, text: string, className?: string): HTMLElement => {
      const element = document.createElement(tag);
      element.textContent = text;
      if (className) element.className = className;
      root.appendChild(element);
      return element;
    };
    addLine('h4', event.title);
    addLine('p', `⏰ ${event.time}`);
    addLine('p', `📍 ${event.place}`);
    addLine('p', `💰 ${event.price ? `${event.price} ₸` : 'Бесплатно'}`);
    const link = addLine('a', 'Подробнее →', 'popup-link') as HTMLAnchorElement;
    link.href = `/events/${encodeURIComponent(event.id)}`;
    link.addEventListener('click', (click) => {
      click.preventDefault();
      void this.router.navigate(['/events', event.id]);
    });
    return root;
  }

  private createIcon(event: EventItem): L.DivIcon {
    const html = `
      <div class="map-marker ${event.isHot ? 'hot' : ''}">
        ${event.isHot ? '🔥' : '📍'}
      </div>
    `;

    return L.divIcon({
      html,
      className: '',
      iconSize: [40, 40],
      popupAnchor: [0, -20],
    });
  }
}
