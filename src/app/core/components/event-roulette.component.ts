import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';
import { ConfettiService } from '../services/confetti.service';
import type { EventItem } from '../types/event.model';

@Component({
  selector: 'app-event-roulette',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="roulette-container">
      <div class="roulette-header">
        <h2>🎰 Крутни судьбу!</h2>
        <p>Нажми кнопку и получи случайное событие</p>
      </div>

      <div class="roulette-wheel">
        <div class="wheel-spinner" [style.transform]="'rotate(' + spinAngle + 'deg)'">
          @for (i of [0, 1, 2, 3, 4, 5]; track i) {
            <div class="wheel-segment" [style.transform]="'rotate(' + (i * 60) + 'deg)'">
              <span>{{ emojis[i] }}</span>
            </div>
          }
        </div>
        <div class="wheel-pointer">🔺</div>
      </div>

      <div class="roulette-controls">
        <button class="spin-button" [disabled]="isSpinning()" (click)="spin()">
          @if (isSpinning()) {
            ⏳ Крутится...
          } @else {
            🎯 КРУТИ!
          }
        </button>
      </div>

      @if (selectedEvent()) {
        <div class="roulette-result">
          <h3>✨ Тебе повезло!</h3>
          <div class="result-card">
            <img [src]="selectedEvent()!.imageUrl" [alt]="selectedEvent()!.title" />
            <div class="result-info">
              <h4>{{ selectedEvent()!.title }}</h4>
              <p>⏰ {{ selectedEvent()!.time }} • {{ selectedEvent()!.date }}</p>
              <p>📍 {{ selectedEvent()!.place }}</p>
              <p class="result-price">{{ selectedEvent()!.price === 0 ? 'Бесплатно' : selectedEvent()!.price + ' ₸' }}</p>
              <a [href]="'/events/' + selectedEvent()!.id" class="result-button">Смотреть подробнее →</a>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .roulette-container {
      max-width: 1200px;
      margin: 2rem auto;
      padding: 0 1.25rem;
    }

    .roulette-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .roulette-header h2 {
      margin: 0 0 0.5rem;
      font-size: clamp(1.5rem, 4vw, 2rem);
      font-weight: 800;
      color: var(--tg-text);
    }

    .roulette-header p {
      margin: 0;
      color: var(--tg-muted);
      font-size: 1rem;
    }

    .roulette-wheel {
      position: relative;
      width: 300px;
      height: 300px;
      margin: 2rem auto;
      perspective: 1000px;
    }

    .wheel-spinner {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: conic-gradient(
        #ff6b35 0deg 60deg,
        #f7931e 60deg 120deg,
        #ffc107 120deg 180deg,
        #ff9800 180deg 240deg,
        #ff5722 240deg 300deg,
        #ff1744 300deg 360deg
      );
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 40px rgba(255, 107, 53, 0.5), inset 0 0 40px rgba(0, 0, 0, 0.1);
      transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      border: 8px solid var(--tg-surface);
    }

    .wheel-segment {
      position: absolute;
      width: 150px;
      height: 150px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .wheel-segment span {
      font-size: 3rem;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
    }

    .wheel-pointer {
      position: absolute;
      top: -15px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 2.5rem;
      filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.3));
      z-index: 10;
    }

    .roulette-controls {
      display: flex;
      justify-content: center;
      margin: 2rem 0;
    }

    .spin-button {
      padding: 1.2rem 3rem;
      font-size: 1.3rem;
      font-weight: 800;
      border: none;
      border-radius: 999px;
      background: linear-gradient(135deg, #ff6b35, #f7931e);
      color: white;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(255, 107, 53, 0.3);
      transition: all 0.3s ease;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    .spin-button:hover:not(:disabled) {
      transform: scale(1.1);
      box-shadow: 0 12px 30px rgba(255, 107, 53, 0.5);
    }

    .spin-button:active:not(:disabled) {
      transform: scale(0.95);
    }

    .spin-button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .roulette-result {
      text-align: center;
      margin-top: 2rem;
      animation: slideUp 0.5s ease;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .roulette-result h3 {
      margin: 0 0 1.5rem;
      font-size: 1.5rem;
      color: var(--tg-button);
    }

    .result-card {
      display: flex;
      flex-direction: column;
      max-width: 500px;
      margin: 0 auto;
      border-radius: 16px;
      overflow: hidden;
      background: var(--tg-surface);
      border: 2px solid var(--tg-button);
      box-shadow: 0 12px 32px rgba(255, 107, 53, 0.2);
    }

    .result-card img {
      width: 100%;
      aspect-ratio: 16 / 9;
      object-fit: cover;
    }

    .result-info {
      padding: 1.5rem;
      text-align: left;
    }

    .result-info h4 {
      margin: 0 0 1rem;
      font-size: 1.3rem;
      color: var(--tg-text);
    }

    .result-info p {
      margin: 0.5rem 0;
      color: var(--tg-muted);
      font-size: 0.95rem;
    }

    .result-price {
      font-weight: 700;
      font-size: 1.1rem;
      color: var(--tg-button);
      margin-top: 1rem;
    }

    .result-button {
      display: inline-block;
      margin-top: 1rem;
      padding: 0.8rem 1.5rem;
      background: var(--tg-button);
      color: var(--tg-button-text);
      border-radius: 999px;
      text-decoration: none;
      font-weight: 700;
      transition: all 0.3s ease;
    }

    .result-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
    }

    @media (max-width: 768px) {
      .roulette-wheel {
        width: 250px;
        height: 250px;
      }

      .spin-button {
        padding: 1rem 2rem;
        font-size: 1.1rem;
      }
    }
  `]
})
export class EventRouletteComponent {
  protected data = inject(DataService);
  protected confetti = inject(ConfettiService);

  emojis = ['🎸', '🍾', '🎭', '🏃', '🎨', '🎤'];
  spinAngle = 0;
  isSpinning = signal(false);
  selectedEvent = signal<EventItem | null>(null);
  private allEvents: EventItem[] = [];

  constructor() {
    this.data.getEvents().subscribe(events => {
      this.allEvents = events.filter(e => new Date(e.date) >= new Date());
    });
  }

  spin(): void {
    if (this.isSpinning() || this.allEvents.length === 0) return;

    this.isSpinning.set(true);
    const spins = Math.floor(Math.random() * 5) + 5;
    const angle = Math.floor(Math.random() * 360);
    const totalRotation = spins * 360 + angle;

    this.spinAngle += totalRotation;

    setTimeout(() => {
      const eventIndex = Math.floor((this.spinAngle % 360) / 60);
      const selectedIndex = eventIndex % this.allEvents.length;
      this.selectedEvent.set(this.allEvents[selectedIndex]);

      // Конфетти при выигрыше
      this.confetti.createConfetti(window.innerWidth / 2, window.innerHeight / 2, 50);
      this.confetti.createParticles(window.innerWidth / 2, window.innerHeight / 2, '🎉', 30);

      this.isSpinning.set(false);
    }, 800);
  }
}
