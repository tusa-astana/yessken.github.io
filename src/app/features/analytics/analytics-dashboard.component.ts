import { Component, inject, computed, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import { I18nService } from '../../core/services/i18n.service';
import { EventUtilsService } from '../../core/services/event-utils.service';
import type { EventItem } from '../../core/types/event.model';

interface AnalyticsMetric {
  label: string;
  value: string | number;
  icon: string;
  trend: 'up' | 'down' | 'stable';
}

@Component({
  selector: 'app-analytics-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="analytics-dashboard">
      <header class="dashboard-header">
        <h1>📊 {{ i18n.t('analytics.heading') || 'Статистика' }}</h1>
        <p>Общие данные по активности событий в Астане</p>
      </header>

      <section class="metrics-grid">
        @for (metric of metrics(); track metric.label) {
          <div class="metric-card">
            <div class="metric-icon">{{ metric.icon }}</div>
            <div class="metric-info">
              <p class="metric-label">{{ metric.label }}</p>
              <p class="metric-value">{{ metric.value }}</p>
              <span class="metric-trend" [class]="metric.trend">{{ getTrendIcon(metric.trend) }}</span>
            </div>
          </div>
        }
      </section>

      <section class="analytics-row">
        <div class="analytics-card">
          <h3>🏆 Топ категории</h3>
          <div class="category-list">
            @for (cat of topCategories(); track cat.name) {
              <div class="category-item">
                <span class="category-name">{{ cat.name }}</span>
                <div class="category-bar">
                  <div class="bar-fill" [style.width.%]="cat.percentage"></div>
                </div>
                <span class="category-count">{{ cat.count }}</span>
              </div>
            }
          </div>
        </div>

        <div class="analytics-card">
          <h3>📅 События по дням</h3>
          <div class="daily-chart">
            @for (day of eventsByDay(); track day.date) {
              <div class="day-bar" [style.height.%]="day.percentage">
                <span class="day-label">{{ day.date }}</span>
                <span class="day-count">{{ day.count }}</span>
              </div>
            }
          </div>
        </div>
      </section>

      <section class="analytics-row">
        <div class="analytics-card full-width">
          <h3>💰 Распределение по цене</h3>
          <div class="price-distribution">
            <div class="price-segment">
              <div class="segment-label">Бесплатные</div>
              <div class="segment-bar">
                <div class="segment-fill free" [style.width.%]="priceDistribution().free"></div>
              </div>
              <div class="segment-value">{{ priceDistribution().freeCount }} событий</div>
            </div>
            <div class="price-segment">
              <div class="segment-label">До 5000 ₸</div>
              <div class="segment-bar">
                <div class="segment-fill cheap" [style.width.%]="priceDistribution().cheap"></div>
              </div>
              <div class="segment-value">{{ priceDistribution().cheapCount }} событий</div>
            </div>
            <div class="price-segment">
              <div class="segment-label">5000+ ₸</div>
              <div class="segment-bar">
                <div class="segment-fill premium" [style.width.%]="priceDistribution().premium"></div>
              </div>
              <div class="segment-value">{{ priceDistribution().premiumCount }} событий</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .analytics-dashboard {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1.25rem 6rem;
    }

    .dashboard-header {
      margin-bottom: 2.5rem;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid var(--tg-line);
    }

    .dashboard-header h1 {
      margin: 0 0 0.5rem;
      font-size: 2rem;
      color: var(--tg-text);
    }

    .dashboard-header p {
      margin: 0;
      color: var(--tg-muted);
      font-size: 0.95rem;
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .metric-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
      border-radius: 12px;
      transition: all 0.3s ease;
    }

    .metric-card:hover {
      border-color: var(--tg-button);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
    }

    .metric-icon {
      font-size: 2rem;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }

    .metric-info {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      flex: 1;
    }

    .metric-label {
      margin: 0;
      font-size: 0.85rem;
      color: var(--tg-muted);
      font-weight: 500;
    }

    .metric-value {
      margin: 0;
      font-size: 1.5rem;
      font-weight: bold;
      color: var(--tg-text);
    }

    .metric-trend {
      font-size: 0.9rem;
      display: inline-block;
      width: fit-content;
    }

    .analytics-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .analytics-card {
      padding: 1.5rem;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
      border-radius: 12px;
    }

    .analytics-card.full-width {
      grid-column: 1 / -1;
    }

    .analytics-card h3 {
      margin: 0 0 1.25rem;
      font-size: 1.1rem;
      color: var(--tg-text);
    }

    .category-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .category-item {
      display: grid;
      grid-template-columns: 100px 1fr 60px;
      align-items: center;
      gap: 0.75rem;
    }

    .category-name {
      font-size: 0.85rem;
      color: var(--tg-text);
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .category-bar {
      height: 24px;
      background: var(--tg-line);
      border-radius: 4px;
      overflow: hidden;
    }

    .bar-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--tg-button), #2196F3);
      transition: width 0.3s ease;
    }

    .category-count {
      font-size: 0.8rem;
      color: var(--tg-muted);
      text-align: right;
    }

    .daily-chart {
      display: flex;
      align-items: flex-end;
      justify-content: space-around;
      height: 150px;
      gap: 0.5rem;
      padding: 1rem 0;
      border-top: 1px solid var(--tg-line);
    }

    .day-bar {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      flex: 1;
      gap: 0.5rem;
      padding: 0.5rem;
      background: linear-gradient(180deg, var(--tg-button) 0%, rgba(33, 150, 243, 0.3) 100%);
      border-radius: 4px 4px 0 0;
      min-height: 30px;
      transition: all 0.2s ease;
    }

    .day-bar:hover {
      opacity: 0.8;
      transform: scaleY(1.05);
    }

    .day-label {
      font-size: 0.65rem;
      color: var(--tg-muted);
      text-align: center;
    }

    .day-count {
      font-size: 0.75rem;
      font-weight: bold;
      color: white;
    }

    .price-distribution {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .price-segment {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .segment-label {
      font-size: 0.85rem;
      color: var(--tg-text);
      font-weight: 500;
    }

    .segment-bar {
      height: 32px;
      background: var(--tg-line);
      border-radius: 6px;
      overflow: hidden;
    }

    .segment-fill {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding-right: 0.75rem;
      font-weight: bold;
      font-size: 0.75rem;
      color: white;
      transition: width 0.3s ease;
    }

    .segment-fill.free {
      background: linear-gradient(90deg, #4CAF50, #81C784);
    }

    .segment-fill.cheap {
      background: linear-gradient(90deg, #2196F3, #64B5F6);
    }

    .segment-fill.premium {
      background: linear-gradient(90deg, #FF9800, #FFB74D);
    }

    .segment-value {
      font-size: 0.8rem;
      color: var(--tg-muted);
    }

    @media (max-width: 768px) {
      .analytics-dashboard {
        padding: 1.5rem 1rem 6rem;
      }

      .dashboard-header h1 {
        font-size: 1.5rem;
      }

      .metrics-grid {
        grid-template-columns: 1fr;
      }

      .analytics-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AnalyticsDashboardComponent {
  protected readonly i18n = inject(I18nService);
  private readonly data = inject(DataService);
  private readonly eventUtils = inject(EventUtilsService);

  private allEvents = signal<EventItem[]>([]);

  metrics = computed(() => {
    const events = this.allEvents();
    const today = new Date().toISOString().slice(0, 10);
    const upcoming = events.filter(e => e.date >= today);
    const past = events.filter(e => e.date < today);
    const freeEvents = events.filter(e => e.price === 0).length;

    return [
      {
        label: 'Всего событий',
        value: events.length,
        icon: '📅',
        trend: 'up' as const
      },
      {
        label: 'Предстоящих',
        value: upcoming.length,
        icon: '🚀',
        trend: 'up' as const
      },
      {
        label: 'Прошедших',
        value: past.length,
        icon: '✅',
        trend: 'stable' as const
      },
      {
        label: 'Бесплатных',
        value: freeEvents,
        icon: '🎁',
        trend: 'up' as const
      }
    ];
  });

  topCategories = computed(() => {
    const events = this.allEvents();
    const categoryMap = new Map<string, number>();

    events.forEach(e => {
      const cat = e.category || 'Прочее';
      categoryMap.set(cat, (categoryMap.get(cat) || 0) + 1);
    });

    const sorted = Array.from(categoryMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const max = Math.max(...sorted.map(c => c.count), 1);
    return sorted.map(cat => ({
      ...cat,
      percentage: (cat.count / max) * 100
    }));
  });

  eventsByDay = computed(() => {
    const events = this.allEvents();
    const dateMap = new Map<string, number>();

    events.forEach(e => {
      const date = new Date(e.date);
      const dayName = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'][date.getDay()];
      dateMap.set(dayName, (dateMap.get(dayName) || 0) + 1);
    });

    const sorted = Array.from(dateMap.entries())
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => {
        const days = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
        return days.indexOf(a.date) - days.indexOf(b.date);
      });

    const max = Math.max(...sorted.map(d => d.count), 1);
    return sorted.map(day => ({
      ...day,
      percentage: (day.count / max) * 100
    }));
  });

  priceDistribution = computed(() => {
    const events = this.allEvents();
    const freeCount = events.filter(e => e.price === 0).length;
    const cheapCount = events.filter(e => e.price && e.price > 0 && e.price < 5000).length;
    const premiumCount = events.filter(e => e.price && e.price >= 5000).length;
    const total = events.length || 1;

    return {
      free: (freeCount / total) * 100,
      freeCount,
      cheap: (cheapCount / total) * 100,
      cheapCount,
      premium: (premiumCount / total) * 100,
      premiumCount
    };
  });

  constructor() {
    this.data.getEvents().subscribe(events => {
      this.allEvents.set(events);
    });
  }

  getTrendIcon(trend: 'up' | 'down' | 'stable'): string {
    switch (trend) {
      case 'up': return '📈';
      case 'down': return '📉';
      case 'stable': return '➡️';
    }
  }
}
