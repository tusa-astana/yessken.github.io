import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';

interface Friend {
  id: string;
  name: string;
  avatar: string;
  eventsAttended: number;
  currentlyGoing: string[];
}

interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  eventsAttended: number;
  streakDays: number;
  isCurrentUser?: boolean;
}

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="leaderboard-container">
      <div class="leaderboard-header">
        <h2>🏆 Лидерборд событий</h2>
        <p>Топ юзеров которые ходят на события</p>
      </div>

      <div class="leaderboard-content">
        <div class="leaderboard-list">
          @for (entry of leaderboard(); track entry.rank) {
            <div class="leaderboard-item" [class.top-3]="entry.rank <= 3" [class.current-user]="entry.isCurrentUser">
              <div class="rank-badge">
                @if (entry.rank === 1) {
                  🥇
                } @else if (entry.rank === 2) {
                  🥈
                } @else if (entry.rank === 3) {
                  🥉
                } @else {
                  #{{ entry.rank }}
                }
              </div>

              <div class="user-info">
                <div class="avatar">{{ entry.avatar }}</div>
                <div class="user-details">
                  <h4>{{ entry.name }} @if (entry.isCurrentUser) { <span class="you">(Ты)</span> }</h4>
                  <p class="stats">
                    📍 {{ entry.eventsAttended }} событий
                    <span class="separator">•</span>
                    🔥 {{ entry.streakDays }} дн. стрик
                  </p>
                </div>
              </div>

              <div class="user-score">
                <div class="score-value">{{ entry.eventsAttended * 100 }}</div>
                <div class="score-label">очков</div>
              </div>
            </div>
          }
        </div>

        <div class="leaderboard-stats">
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-content">
              <h4>Активных юзеров</h4>
              <p class="stat-value">{{ activeUsers() }}</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">🎉</div>
            <div class="stat-content">
              <h4>Событий в месяц</h4>
              <p class="stat-value">342</p>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon">🔥</div>
            <div class="stat-content">
              <h4>Стрик лидера</h4>
              <p class="stat-value">45 дней</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .leaderboard-container {
      max-width: 1200px;
      margin: 2rem auto;
      padding: 0 1.25rem;
    }

    .leaderboard-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .leaderboard-header h2 {
      margin: 0 0 0.5rem;
      font-size: clamp(1.5rem, 4vw, 2rem);
      font-weight: 800;
      color: var(--tg-text);
    }

    .leaderboard-header p {
      margin: 0;
      color: var(--tg-muted);
      font-size: 1rem;
    }

    .leaderboard-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
    }

    .leaderboard-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .leaderboard-item {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      padding: 1.25rem;
      border-radius: 12px;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
      transition: all 0.3s ease;
      animation: slideIn 0.5s ease;
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(-20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .leaderboard-item:hover {
      border-color: var(--tg-button);
      transform: translateX(8px);
      box-shadow: 0 4px 16px rgba(255, 107, 53, 0.1);
    }

    .leaderboard-item.top-3 {
      background: linear-gradient(135deg, rgba(255, 107, 53, 0.08), rgba(247, 147, 30, 0.08));
      border-color: var(--tg-button);
      border-width: 2px;
    }

    .rank-badge {
      flex-shrink: 0;
      font-size: 2rem;
      text-align: center;
      min-width: 50px;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex: 1;
      min-width: 0;
    }

    .avatar {
      flex-shrink: 0;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.8rem;
      background: linear-gradient(135deg, #ff6b35, #f7931e);
      box-shadow: 0 2px 8px rgba(255, 107, 53, 0.3);
    }

    .user-details h4 {
      margin: 0;
      font-size: 1.05rem;
      color: var(--tg-text);
      font-weight: 700;
    }

    .stats {
      margin: 0.5rem 0 0;
      font-size: 0.85rem;
      color: var(--tg-muted);
    }

    .separator {
      margin: 0 0.5rem;
      opacity: 0.5;
    }

    .user-score {
      flex-shrink: 0;
      text-align: center;
      padding: 0.75rem 1.5rem;
      background: rgba(255, 107, 53, 0.1);
      border-radius: 8px;
      border-left: 3px solid var(--tg-button);
    }

    .score-value {
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--tg-button);
    }

    .score-label {
      font-size: 0.75rem;
      color: var(--tg-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-top: 0.25rem;
    }

    .leaderboard-stats {
      display: grid;
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    .stat-card {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1.25rem;
      border-radius: 12px;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
      transition: all 0.3s ease;
    }

    .stat-card:hover {
      border-color: var(--tg-button);
      transform: translateY(-4px);
      box-shadow: 0 8px 20px rgba(255, 107, 53, 0.15);
    }

    .stat-icon {
      font-size: 2.5rem;
      flex-shrink: 0;
    }

    .stat-content h4 {
      margin: 0;
      font-size: 0.95rem;
      color: var(--tg-muted);
      font-weight: 600;
    }

    .stat-value {
      margin: 0.5rem 0 0;
      font-size: 1.8rem;
      font-weight: 800;
      color: var(--tg-text);
    }

    @media (max-width: 1024px) {
      .leaderboard-content {
        grid-template-columns: 1fr;
      }

      .leaderboard-stats {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 768px) {
      .leaderboard-item {
        gap: 1rem;
        padding: 1rem;
      }

      .avatar {
        width: 40px;
        height: 40px;
        font-size: 1.5rem;
      }

      .user-details h4 {
        font-size: 0.95rem;
      }

      .stats {
        font-size: 0.8rem;
      }

      .user-score {
        padding: 0.5rem 1rem;
      }

      .score-value {
        font-size: 1.3rem;
      }

      .leaderboard-stats {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class LeaderboardComponent implements OnInit {
  leaderboard = signal<LeaderboardEntry[]>([]);
  activeUsers = signal(1254);

  baseLeaderboard: LeaderboardEntry[] = [
    { rank: 1, name: 'Марат 🎸', avatar: '👨', eventsAttended: 42, streakDays: 45 },
    { rank: 2, name: 'Лена 🎉', avatar: '👩', eventsAttended: 38, streakDays: 32 },
    { rank: 3, name: 'Даня 🎭', avatar: '🧑', eventsAttended: 35, streakDays: 28 },
  ];

  ngOnInit() {
    this.updateLeaderboard();
  }

  private updateLeaderboard() {
    // Get current user stats - based on simulated activity
    const userActivity = Math.floor(Math.random() * 42) + 1; // Random 1-42
    const streak = Math.floor(Math.random() * 45) + 1; // Random 1-45

    // Build final leaderboard with current user
    const currentUserEntry: LeaderboardEntry = {
      rank: userActivity > 30 ? 2 : (userActivity > 20 ? 3 : 4),
      name: 'Ты 🚀',
      avatar: '😊',
      eventsAttended: userActivity,
      streakDays: streak,
      isCurrentUser: true,
    };

    const finalLeaderboard = [
      this.baseLeaderboard[0],
      ...(userActivity > 38 ? [] : [this.baseLeaderboard[1]]),
      currentUserEntry,
      ...(userActivity > 35 ? [] : [this.baseLeaderboard[2]]),
    ]
      .slice(0, 5)
      .sort((a, b) => b.eventsAttended - a.eventsAttended)
      .map((entry, idx) => ({ ...entry, rank: idx + 1 }));

    this.leaderboard.set(finalLeaderboard);
  }
}
