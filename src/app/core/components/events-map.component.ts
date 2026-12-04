import { Component, inject, OnInit, signal, viewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';
import type { EventItem } from '../types/event.model';
import * as L from 'leaflet';

@Component({
  selector: 'app-events-map',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="map-container">
      <div class="map-header">
        <h2>🗺️ События на карте Астаны</h2>
        <div class="map-controls">
          <button class="filter-btn" [class.active]="filterCategory() === ''" (click)="filterCategory.set('')">Все</button>
          <button class="filter-btn" [class.active]="filterCategory() === 'концерт'" (click)="filterCategory.set('концерт')">🎸 Концерты</button>
          <button class="filter-btn" [class.active]="filterCategory() === 'клуб'" (click)="filterCategory.set('клуб')">🎉 Клубы</button>
          <button class="filter-btn" [class.active]="filterCategory() === 'ресторан'" (click)="filterCategory.set('ресторан')">🍴 Еда</button>
        </div>
      </div>
      <div #mapElement class="map" id="astana-map"></div>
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
export class EventsMapComponent implements OnInit {
  protected data = inject(DataService);
  mapElement = viewChild<ElementRef>('mapElement');

  filterCategory = signal<string>('');
  visibleEvents = signal<EventItem[]>([]);
  private map: L.Map | null = null;
  private markers: Map<string, L.Marker> = new Map();

  ngOnInit(): void {
    this.loadEvents();
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initMap(), 100);
  }

  private loadEvents(): void {
    this.data.getEvents().subscribe(events => {
      const filtered = this.filterCategory()
        ? events.filter(e => e.category.includes(this.filterCategory()))
        : events;
      this.visibleEvents.set(filtered);
      this.updateMarkers(filtered);
    });
  }

  private initMap(): void {
    if (this.map || !this.mapElement()) return;

    // Координаты центра Астаны
    this.map = L.map('astana-map').setView([51.1694, 71.4491], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap',
      maxZoom: 19,
    }).addTo(this.map);

    this.loadEvents();
  }

  private updateMarkers(events: EventItem[]): void {
    if (!this.map) return;

    // Удаляем старые маркеры
    this.markers.forEach(marker => this.map?.removeLayer(marker));
    this.markers.clear();

    // Добавляем новые маркеры
    events.forEach(event => {
      const icon = this.createIcon(event);
      const marker = L.marker([event.lat, event.lng], { icon }).addTo(this.map!);

      const popupContent = `
        <div class="event-popup">
          <h4>${event.title}</h4>
          <p>⏰ ${event.time}</p>
          <p>📍 ${event.place}</p>
          <p>💰 ${event.price === 0 ? 'Бесплатно' : event.price + ' ₸'}</p>
          <a href="/events/${event.id}" class="popup-link">Подробнее →</a>
        </div>
      `;

      marker.bindPopup(popupContent);
      this.markers.set(event.id, marker);
    });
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
