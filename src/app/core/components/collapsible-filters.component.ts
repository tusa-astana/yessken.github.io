import { Component, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-collapsible-filters',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="filters-container">
      <button class="filters-toggle" (click)="toggleFilters()">
        <span>🔍 Фильтры {{ filtersOpen() ? '▲' : '▼' }}</span>
        @if (activeFiltersCount() > 0) {
          <span class="badge">{{ activeFiltersCount() }}</span>
        }
      </button>

      @if (filtersOpen()) {
        <div class="filters-panel">
          <div class="filter-group">
            <label>Категория</label>
            <select (change)="onCategoryChange($event)">
              <option value="">Все категории</option>
              <option value="концерт">🎸 Концерты</option>
              <option value="вечеринка">🎉 Вечеринки</option>
              <option value="бар">🍺 Бары</option>
              <option value="ресторан">🍴 Рестораны</option>
              <option value="спорт">⚽ Спорт</option>
              <option value="фестиваль">🎪 Фестивали</option>
            </select>
          </div>

          <div class="filter-group">
            <label>Цена</label>
            <div class="price-chips">
              <button class="chip" (click)="setPriceFilter('all')" [class.active]="priceFilter() === 'all'">Все</button>
              <button class="chip" (click)="setPriceFilter('free')" [class.active]="priceFilter() === 'free'">Бесплатно</button>
              <button class="chip" (click)="setPriceFilter('under5000')" [class.active]="priceFilter() === 'under5000'">До 5000₸</button>
            </div>
          </div>

          <div class="filter-group">
            <label>Дата</label>
            <select (change)="onDateChange($event)">
              <option value="">Любая дата</option>
              <option value="today">Сегодня</option>
              <option value="weekend">Выходные</option>
              <option value="week">На неделю</option>
            </select>
          </div>

          <div class="filter-actions">
            <button class="btn-clear" (click)="clearFilters()">Очистить</button>
            <button class="btn-apply" (click)="applyFilters()">Применить</button>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .filters-container {
      margin-bottom: 1.5rem;
    }

    .filters-toggle {
      width: 100%;
      padding: 1rem;
      border: 2px solid var(--tg-line);
      border-radius: 12px;
      background: var(--tg-surface);
      color: var(--tg-text);
      font-weight: 700;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      transition: all 0.3s ease;
    }

    .filters-toggle:hover {
      border-color: #667eea;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05));
    }

    .badge {
      display: inline-block;
      min-width: 24px;
      height: 24px;
      padding: 0 0.6rem;
      background: #667eea;
      color: white;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .filters-panel {
      margin-top: 1rem;
      padding: 1.5rem;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
      border-radius: 12px;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      animation: slideDown 0.3s ease;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .filter-group {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .filter-group label {
      font-weight: 700;
      color: var(--tg-text);
      font-size: 0.95rem;
    }

    .filter-group select {
      padding: 0.75rem;
      border: 1px solid var(--tg-line);
      border-radius: 8px;
      background: var(--tg-bg);
      color: var(--tg-text);
      font-size: 0.95rem;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .filter-group select:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .price-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .chip {
      padding: 0.6rem 1.2rem;
      border: 2px solid var(--tg-line);
      border-radius: 999px;
      background: transparent;
      color: var(--tg-text);
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s ease;
    }

    .chip:hover {
      border-color: #667eea;
      color: #667eea;
    }

    .chip.active {
      background: #667eea;
      color: white;
      border-color: #667eea;
    }

    .filter-actions {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }

    .btn-clear,
    .btn-apply {
      flex: 1;
      padding: 0.8rem;
      border: none;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-clear {
      background: var(--tg-line);
      color: var(--tg-text);
    }

    .btn-clear:hover {
      background: var(--tg-muted);
    }

    .btn-apply {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .btn-apply:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
    }

    @media (max-width: 768px) {
      .filters-panel {
        padding: 1rem;
        gap: 1rem;
      }

      .filter-actions {
        flex-direction: column;
      }
    }
  `]
})
export class CollapsibleFiltersComponent {
  filtersOpen = signal(false);
  priceFilter = signal('all');
  activeFiltersCount = signal(0);

  @Output() categoryChange = new EventEmitter<string>();
  @Output() priceChange = new EventEmitter<string>();
  @Output() dateChange = new EventEmitter<string>();

  toggleFilters(): void {
    this.filtersOpen.set(!this.filtersOpen());
  }

  onCategoryChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.categoryChange.emit(value);
    this.updateActiveCount();
  }

  onDateChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.dateChange.emit(value);
    this.updateActiveCount();
  }

  setPriceFilter(value: string): void {
    this.priceFilter.set(value);
    this.priceChange.emit(value);
    this.updateActiveCount();
  }

  clearFilters(): void {
    this.priceFilter.set('all');
    this.categoryChange.emit('');
    this.priceChange.emit('all');
    this.dateChange.emit('');
    this.activeFiltersCount.set(0);
  }

  applyFilters(): void {
    this.filtersOpen.set(false);
  }

  private updateActiveCount(): void {
    let count = 0;
    if (this.priceFilter() !== 'all') count++;
    this.activeFiltersCount.set(count);
  }
}
