import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AchievementsService } from '../../core/services/achievements.service';

@Component({
  selector: 'app-badges-showcase',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="badges-showcase">
      <div class="badges-header">
        <h2>🏆 Мои достижения</h2>
        <div class="progress-bar">
          <div class="progress-fill" [style.width.%]="progressPercent()"></div>
          <span class="progress-text">{{ achievements.badgesUnlocked() }}/{{ achievements.totalBadges() }}</span>
        </div>
      </div>

      <div class="badges-grid">
        @for (badge of achievements.getBadges(); track badge.id) {
          <div class="badge-card" [class.unlocked]="badge.unlocked">
            <div class="badge-icon">{{ badge.icon }}</div>
            <div class="badge-info">
              <h4>{{ badge.name }}</h4>
              <p>{{ badge.description }}</p>
              @if (badge.progress !== undefined && badge.total) {
                <div class="badge-progress">
                  <div class="mini-bar">
                    <div class="mini-fill" [style.width.%]="(badge.progress / badge.total) * 100"></div>
                  </div>
                  <span class="progress-label">{{ badge.progress }}/{{ badge.total }}</span>
                </div>
              }
              @if (badge.unlocked && badge.unlockedDate) {
                <span class="unlock-date">✓ {{ formatDate(badge.unlockedDate) }}</span>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .badges-showcase {
      max-width: 1000px;
      margin: 2rem auto;
      padding: 1.25rem;
    }

    .badges-header {
      margin-bottom: 2rem;
    }

    .badges-header h2 {
      margin: 0 0 1rem;
      font-size: 1.8rem;
      color: var(--tg-text);
    }

    .progress-bar {
      position: relative;
      height: 32px;
      background: var(--tg-line);
      border-radius: 16px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .progress-fill {
      position: absolute;
      left: 0;
      top: 0;
      height: 100%;
      background: linear-gradient(90deg, #4CAF50, #81C784);
      transition: width 0.3s ease;
    }

    .progress-text {
      position: relative;
      z-index: 2;
      font-weight: bold;
      color: var(--tg-text);
      font-size: 0.9rem;
    }

    .badges-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1rem;
    }

    .badge-card {
      display: flex;
      gap: 1rem;
      padding: 1rem;
      background: var(--tg-surface);
      border: 2px solid var(--tg-line);
      border-radius: 12px;
      transition: all 0.3s ease;
      opacity: 0.6;
    }

    .badge-card.unlocked {
      opacity: 1;
      border-color: #4CAF50;
      background: rgba(76, 175, 80, 0.05);
    }

    .badge-card:hover {
      transform: translateY(-4px);
      border-color: var(--tg-button);
    }

    .badge-icon {
      font-size: 2.5rem;
      display: flex;
      align-items: center;
      flex-shrink: 0;
      filter: grayscale(100%);
    }

    .badge-card.unlocked .badge-icon {
      filter: grayscale(0%);
      animation: bounce 0.6s ease-in-out;
    }

    @keyframes bounce {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.2); }
    }

    .badge-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .badge-info h4 {
      margin: 0;
      font-size: 1rem;
      color: var(--tg-text);
    }

    .badge-info p {
      margin: 0;
      font-size: 0.85rem;
      color: var(--tg-muted);
    }

    .badge-progress {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .mini-bar {
      height: 6px;
      background: var(--tg-line);
      border-radius: 3px;
      overflow: hidden;
    }

    .mini-fill {
      height: 100%;
      background: linear-gradient(90deg, #2196F3, #64B5F6);
      transition: width 0.3s ease;
    }

    .progress-label {
      font-size: 0.75rem;
      color: var(--tg-muted);
    }

    .unlock-date {
      font-size: 0.8rem;
      color: #4CAF50;
      font-weight: 600;
    }

    @media (max-width: 768px) {
      .badges-grid {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 0.75rem;
      }

      .badge-card {
        padding: 0.75rem;
        gap: 0.75rem;
      }

      .badge-icon {
        font-size: 2rem;
      }

      .badge-info h4 {
        font-size: 0.9rem;
      }

      .badge-info p {
        font-size: 0.75rem;
      }
    }
  `]
})
export class BadgesShowcaseComponent {
  protected readonly achievements = inject(AchievementsService);

  progressPercent = (): number => {
    const total = this.achievements.totalBadges();
    const unlocked = this.achievements.badgesUnlocked();
    return total > 0 ? (unlocked / total) * 100 : 0;
  };

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short'
    });
  }
}
