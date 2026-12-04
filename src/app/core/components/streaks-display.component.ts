import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StreaksService } from '../../core/services/streaks.service';

@Component({
  selector: 'app-streaks-display',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="streaks-container">
      <!-- Streaks Section -->
      <div class="streaks-section">
        <h3>🔥 Текущие серии</h3>
        <div class="streaks-list">
          @for (streak of streaks.getActiveStreaks(); track streak.id) {
            <div class="streak-item">
              <div class="streak-icon">{{ streak.icon }}</div>
              <div class="streak-info">
                <p class="streak-name">{{ streak.name }}</p>
                <div class="streak-progress">
                  <div class="progress-bar">
                    <div class="progress-fill" [style.width.%]="(streak.current / streak.goal) * 100"></div>
                  </div>
                  <span class="progress-text">{{ streak.current }}/{{ streak.goal }}</span>
                </div>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Challenges Section -->
      <div class="challenges-section">
        <h3>🎯 Челленджи на неделю</h3>
        <div class="challenges-list">
          @for (challenge of streaks.getChallenges(); track challenge.id) {
            <div class="challenge-card">
              <div class="challenge-header">
                <span class="challenge-icon">{{ challenge.icon }}</span>
                <span class="challenge-name">{{ challenge.name }}</span>
              </div>
              <p class="challenge-desc">{{ challenge.description }}</p>
              <div class="challenge-progress">
                <div class="progress-bar">
                  <div class="progress-fill" [style.width.%]="(challenge.progress / challenge.goal) * 100"></div>
                </div>
                <span class="progress-text">{{ challenge.progress }}/{{ challenge.goal }}</span>
              </div>
              <div class="challenge-reward">
                <span>Награда: {{ challenge.reward }}</span>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .streaks-container {
      padding: 1rem 0;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .streaks-section,
    .challenges-section {
      background: var(--tg-surface);
      border-radius: 12px;
      padding: 1.25rem;
      border: 1px solid var(--tg-line);
    }

    .streaks-section h3,
    .challenges-section h3 {
      margin: 0 0 1rem;
      font-size: 1.1rem;
      color: var(--tg-text);
    }

    .streaks-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .streak-item {
      display: flex;
      gap: 1rem;
      padding: 0.75rem;
      background: var(--tg-bg);
      border-radius: 8px;
      align-items: center;
      transition: all 0.2s ease;
    }

    .streak-item:hover {
      background: var(--tg-line);
      transform: translateX(4px);
    }

    .streak-icon {
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .streak-info {
      flex: 1;
    }

    .streak-name {
      margin: 0 0 0.5rem;
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--tg-text);
    }

    .streak-progress,
    .challenge-progress {
      display: flex;
      gap: 0.75rem;
      align-items: center;
    }

    .progress-bar {
      flex: 1;
      height: 8px;
      background: var(--tg-line);
      border-radius: 4px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #FFC107, #FF9800);
      transition: width 0.3s ease;
    }

    .progress-text {
      font-size: 0.75rem;
      color: var(--tg-muted);
      font-weight: 600;
      min-width: 30px;
      text-align: right;
    }

    .challenges-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1rem;
    }

    .challenge-card {
      padding: 1rem;
      background: var(--tg-bg);
      border: 1px solid var(--tg-line);
      border-radius: 8px;
      transition: all 0.2s ease;
    }

    .challenge-card:hover {
      border-color: var(--tg-button);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .challenge-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
    }

    .challenge-icon {
      font-size: 1.5rem;
    }

    .challenge-name {
      font-weight: 600;
      color: var(--tg-text);
    }

    .challenge-desc {
      margin: 0 0 1rem;
      font-size: 0.85rem;
      color: var(--tg-muted);
    }

    .challenge-reward {
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--tg-line);
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--tg-button);
    }

    @media (max-width: 768px) {
      .streaks-container {
        gap: 1.5rem;
      }

      .challenges-list {
        grid-template-columns: 1fr;
      }

      .streaks-section,
      .challenges-section {
        padding: 1rem;
      }
    }
  `]
})
export class StreaksDisplayComponent {
  protected streaks = inject(StreaksService);
}
