import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { ToastService } from '../../core/services/toast.service';
import type { EventItem } from '../../core/types/event.model';

@Component({
  selector: 'app-roulette',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="roulette-container">
      <div class="roulette-wheel">
        <button class="spin-button" (click)="spinRoulette()" [disabled]="isSpinning()">
          <span class="spin-icon" [class.spinning]="isSpinning()">🎰</span>
          <span class="spin-text">{{ isSpinning() ? 'Крутится...' : 'Удачи! 🎲' }}</span>
        </button>
      </div>

      @if (currentEvent()) {
        <div class="roulette-result">
          <div class="result-card" [class.show]="showResult()">
            <div class="card-image">
              @if (currentEvent()!.imageUrl) {
                <img [src]="currentEvent()!.imageUrl" [alt]="currentEvent()!.title" />
              } @else {
                <div class="image-placeholder">🎉</div>
              }
            </div>
            <div class="card-content">
              <div class="result-label">✨ Вот это событие! ✨</div>
              <h2>{{ currentEvent()!.title }}</h2>
              <p class="event-meta">
                📅 {{ currentEvent()!.date }} · ⏰ {{ currentEvent()!.time }}
              </p>
              <p class="event-place">📍 {{ currentEvent()!.place }}</p>
              <p class="event-category">{{ currentEvent()!.category }}</p>
              <p class="event-price">
                {{ currentEvent()!.price === 0 ? '🎁 Бесплатно' : '💰 ' + currentEvent()!.price + ' ₸' }}
              </p>
            </div>
            <div class="result-actions">
              <button class="action-btn love" (click)="addToFavorites()">❤️ Сохранить</button>
              <button class="action-btn share" (click)="shareEvent()">📤 Поделиться</button>
              <a [routerLink]="['/events', currentEvent()!.id]" class="action-btn view">👀 Подробнее</a>
              <button class="action-btn next" (click)="spinRoulette()">🎲 Еще!</button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .roulette-container {
      max-width: 600px;
      margin: 2rem auto;
      padding: 1.25rem;
    }

    .roulette-wheel {
      display: flex;
      justify-content: center;
      margin-bottom: 2rem;
    }

    .spin-button {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      width: 180px;
      height: 180px;
      border-radius: 50%;
      border: 4px solid var(--tg-button);
      background: linear-gradient(135deg, var(--tg-button), #2196F3);
      color: white;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 8px 24px rgba(33, 150, 243, 0.3);
      position: relative;
      overflow: hidden;
    }

    .spin-button:hover:not(:disabled) {
      transform: scale(1.08);
      box-shadow: 0 12px 32px rgba(33, 150, 243, 0.4);
    }

    .spin-button:active:not(:disabled) {
      transform: scale(0.95);
    }

    .spin-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .spin-icon {
      font-size: 3rem;
      display: block;
      transition: transform 0.1s ease;
    }

    .spin-icon.spinning {
      animation: spin 0.6s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .spin-text {
      font-size: 0.95rem;
      text-align: center;
    }

    .roulette-result {
      position: relative;
      min-height: 500px;
    }

    .result-card {
      position: absolute;
      width: 100%;
      background: var(--tg-surface);
      border: 2px solid var(--tg-button);
      border-radius: 16px;
      overflow: hidden;
      opacity: 0;
      transform: scale(0.9) translateY(-20px);
      transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
      pointer-events: none;
    }

    .result-card.show {
      opacity: 1;
      transform: scale(1) translateY(0);
      pointer-events: auto;
    }

    .card-image {
      width: 100%;
      aspect-ratio: 2 / 1;
      overflow: hidden;
      background: var(--tg-line);
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .image-placeholder {
      width: 100%;
      height: 100%;
      display: grid;
      place-items: center;
      font-size: 3rem;
      background: linear-gradient(135deg, rgba(33, 150, 243, 0.1), rgba(33, 150, 243, 0.05));
    }

    .card-content {
      padding: 1.5rem;
    }

    .result-label {
      text-align: center;
      font-size: 0.9rem;
      color: var(--tg-button);
      font-weight: bold;
      margin-bottom: 0.5rem;
      animation: pulse 1s ease-in-out infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.6; }
    }

    .card-content h2 {
      margin: 0 0 1rem;
      font-size: 1.5rem;
      color: var(--tg-text);
      line-height: 1.3;
    }

    .event-meta {
      margin: 0.5rem 0;
      color: var(--tg-muted);
      font-size: 0.95rem;
    }

    .event-place {
      margin: 0.5rem 0;
      color: var(--tg-muted);
      font-size: 0.95rem;
      font-weight: 500;
    }

    .event-category {
      margin: 0.5rem 0;
      display: inline-block;
      background: rgba(33, 150, 243, 0.1);
      color: var(--tg-button);
      padding: 0.4rem 0.8rem;
      border-radius: 6px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .event-price {
      margin: 1rem 0 0;
      font-size: 1.1rem;
      font-weight: bold;
      color: var(--tg-button);
    }

    .result-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      padding: 1rem 1.5rem 1.5rem;
      border-top: 1px solid var(--tg-line);
    }

    .result-actions .action-btn:nth-child(3),
    .result-actions .action-btn:nth-child(4) {
      grid-column: span 1;
    }

    @media (max-width: 600px) {
      .result-actions {
        grid-template-columns: 1fr 1fr;
      }
    }

    .action-btn {
      padding: 0.75rem 1rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      font-size: 0.9rem;
    }

    .action-btn.love {
      background: rgba(244, 67, 54, 0.1);
      color: #f44336;
      border: 1px solid #f44336;
    }

    .action-btn.love:hover {
      background: rgba(244, 67, 54, 0.2);
      transform: scale(1.05);
    }

    .action-btn.share {
      background: rgba(76, 175, 80, 0.1);
      color: #4CAF50;
      border: 1px solid #4CAF50;
    }

    .action-btn.share:hover {
      background: rgba(76, 175, 80, 0.2);
      transform: scale(1.05);
    }

    .action-btn.view {
      background: rgba(33, 150, 243, 0.1);
      color: var(--tg-button);
      border: 1px solid var(--tg-button);
    }

    .action-btn.view:hover {
      background: rgba(33, 150, 243, 0.2);
      transform: scale(1.05);
    }

    .action-btn.next {
      background: linear-gradient(135deg, var(--tg-button), #2196F3);
      color: white;
      border: none;
      grid-column: span 2;
    }

    .action-btn.next:hover {
      box-shadow: 0 4px 12px rgba(33, 150, 243, 0.3);
      transform: scale(1.02);
    }

    @media (max-width: 600px) {
      .roulette-container {
        margin: 1rem auto;
        padding: 1rem;
      }

      .spin-button {
        width: 150px;
        height: 150px;
      }

      .spin-icon {
        font-size: 2.5rem;
      }
    }
  `]
})
export class RouletteComponent {
  private readonly data = inject(DataService);
  private readonly toast = inject(ToastService);

  isSpinning = signal(false);
  showResult = signal(false);
  currentEvent = signal<EventItem | null>(null);
  private allEvents: EventItem[] = [];

  constructor() {
    this.data.getEvents().subscribe(events => {
      this.allEvents = events;
    });
  }

  spinRoulette(): void {
    if (this.isSpinning() || this.allEvents.length === 0) return;

    this.isSpinning.set(true);
    this.showResult.set(false);

    setTimeout(() => {
      const randomEvent = this.allEvents[Math.floor(Math.random() * this.allEvents.length)];
      this.currentEvent.set(randomEvent);
      this.showResult.set(true);
      this.isSpinning.set(false);
      this.toast.info('🎉 Вот это событие!');
    }, 800);
  }

  addToFavorites(): void {
    if (this.currentEvent()) {
      this.toast.success('❤️ Добавлено в избранное');
    }
  }

  shareEvent(): void {
    if (this.currentEvent()) {
      this.toast.success('📤 Ссылка скопирована');
    }
  }
}
