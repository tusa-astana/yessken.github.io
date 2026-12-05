import { Component, Output, EventEmitter, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event-filters',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="filters-bar">
      <div class="filter-group">
        <button
          *ngFor="let d of dateOptions"
          [class.active]="selectedDate() === d.value"
          (click)="selectDate(d.value)"
          class="filter-btn">
          {{ d.label }}
        </button>
      </div>

      <div class="filter-group">
        <button
          [class.active]="showPrice()"
          (click)="showPrice.set(!showPrice())"
          class="filter-btn">💰 Цена
        </button>
        @if (showPrice()) {
          <div class="price-menu">
            <button *ngFor="let p of priceOptions" (click)="selectPrice(p.value)" class="price-option">
              {{ p.label }}
            </button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .filters-bar {
      display: flex;
      gap: 1rem;
      padding: 1rem;
      background: var(--tg-surface);
      border-bottom: 1px solid var(--tg-line);
      overflow-x: auto;
      scrollbar-width: none;
    }
    .filters-bar::-webkit-scrollbar { display: none; }
    .filter-group { display: flex; gap: 0.5rem; }
    .filter-btn {
      padding: 0.6rem 1rem;
      border: 1px solid var(--tg-line);
      border-radius: 999px;
      background: transparent;
      color: var(--tg-muted);
      cursor: pointer;
      font-size: 0.8rem;
      white-space: nowrap;
      transition: all 0.2s ease;
    }
    .filter-btn.active {
      background: var(--tg-button);
      color: var(--tg-button-text);
      border-color: var(--tg-button);
    }
    .filter-btn:hover { border-color: var(--tg-button); }
    .price-menu {
      position: absolute;
      background: var(--tg-bg);
      border: 1px solid var(--tg-line);
      border-radius: 8px;
      z-index: 10;
      top: 100%;
      display: flex;
      flex-direction: column;
      min-width: 150px;
    }
    .price-option {
      padding: 0.6rem 1rem;
      border: none;
      background: transparent;
      text-align: left;
      cursor: pointer;
      transition: background 0.2s ease;
    }
    .price-option:hover { background: var(--tg-line); }
  `]
})
export class EventFiltersComponent {
  @Output() dateChange = new EventEmitter<string>();
  @Output() priceChange = new EventEmitter<string>();

  selectedDate = signal<string>('week');
  selectedPrice = signal<string>('all');
  showPrice = signal(false);

  dateOptions = [
    { label: '📅 Сегодня', value: 'today' },
    { label: '📅 Завтра', value: 'tomorrow' },
    { label: '📅 Неделя', value: 'week' },
    { label: '📅 Месяц', value: 'month' },
    { label: '📅 Все', value: 'all' },
  ];

  priceOptions = [
    { label: 'Все цены', value: 'all' },
    { label: 'Бесплатно', value: 'free' },
    { label: 'До 5000₸', value: '5k' },
    { label: '5-10k₸', value: '10k' },
    { label: 'Дороже', value: 'expensive' },
  ];

  selectDate(value: string): void {
    this.selectedDate.set(value);
    this.dateChange.emit(value);
  }

  selectPrice(value: string): void {
    this.selectedPrice.set(value);
    this.showPrice.set(false);
    this.priceChange.emit(value);
  }
}
