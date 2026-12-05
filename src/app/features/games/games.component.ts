import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../core/services/data.service';
import type { EventItem } from '../../core/types/event.model';

interface GameState {
  currentEvent: EventItem | null;
  options: EventItem[];
  score: number;
  streak: number;
  gameOver: boolean;
}

@Component({
  selector: 'app-games',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="games-container">
      <div class="game-header">
        <h1>🎮 Игры Astana Party</h1>
        <p>Угадай событие по описанию</p>
      </div>

      @if (!gameStarted()) {
        <div class="game-menu">
          <button (click)="startGame()" class="btn-start">
            🎯 Начать игру
          </button>
          <div class="game-info">
            <h3>Как играть:</h3>
            <ul>
              <li>Прочитай описание события</li>
              <li>Выбери правильное событие из 4 вариантов</li>
              <li>Собирай серию побед! 🔥</li>
              <li>Получай очки за каждый правильный ответ</li>
            </ul>
          </div>
        </div>
      } @else if (!gameState().gameOver && gameState().currentEvent) {
        <div class="game-board">
          <div class="game-score">
            <div class="score-item">
              <span>Очки</span>
              <strong>{{ gameState().score }}</strong>
            </div>
            <div class="score-item">
              <span>Серия 🔥</span>
              <strong>{{ gameState().streak }}</strong>
            </div>
          </div>

          <div class="question">
            <h2>Какое это событие?</h2>
            <div class="description">
              "{{ gameState().currentEvent!.description }}"
            </div>
            <div class="meta-hint">
              <span>📅 {{ gameState().currentEvent!.date }}</span>
              <span>📍 {{ gameState().currentEvent!.place }}</span>
            </div>
          </div>

          <div class="options">
            @for (option of gameState().options; track option.id) {
              <button
                (click)="selectAnswer(option)"
                [class.correct]="selectedAnswer() === option && selectedAnswer()?.id === gameState().currentEvent!.id"
                [class.incorrect]="selectedAnswer() === option && selectedAnswer()?.id !== gameState().currentEvent!.id"
                [disabled]="selectedAnswer() !== null"
                class="option-btn">
                {{ option.title }}
                @if (selectedAnswer() === option && selectedAnswer()?.id === gameState().currentEvent!.id) {
                  <span class="result">✅</span>
                }
                @if (selectedAnswer() === option && selectedAnswer()?.id !== gameState().currentEvent!.id) {
                  <span class="result">❌</span>
                }
              </button>
            }
          </div>

          @if (selectedAnswer() !== null) {
            <button (click)="nextQuestion()" class="btn-next">
              Следующий вопрос →
            </button>
          }
        </div>
      } @else {
        <div class="game-over">
          <h2>🏆 Игра окончена!</h2>
          <div class="final-score">
            <div class="score-display">
              <span>Финальный счёт</span>
              <strong>{{ gameState().score }}</strong>
            </div>
            <div class="streak-display">
              <span>Лучшая серия</span>
              <strong>{{ gameState().streak }}</strong>
            </div>
          </div>

          <div class="game-result">
            @if (gameState().score >= 50) {
              <p>🌟 Отлично! Ты эксперт по событиям!</p>
            } @else if (gameState().score >= 30) {
              <p>😊 Хорошо! Играй ещё, чтобы улучшить результат!</p>
            } @else {
              <p>💪 Неплохо! Попробуй ещё раз!</p>
            }
          </div>

          <div class="game-actions">
            <button (click)="startGame()" class="btn-restart">
              🔄 Играть снова
            </button>
            <button (click)="goHome()" class="btn-home">
              🏠 К событиям
            </button>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .games-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #176b4a 0%, #0f4a2f 100%);
      padding: 1.5rem 1rem;
      max-width: 600px;
      margin: 0 auto;
      color: white;
    }

    .game-header {
      text-align: center;
      margin-bottom: 2rem;
      padding: 1.5rem 0;
    }

    .game-header h1 {
      margin: 0 0 0.5rem;
      font-size: 2rem;
    }

    .game-header p {
      margin: 0;
      opacity: 0.9;
    }

    .game-menu, .game-board, .game-over {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 16px;
      padding: 2rem;
      color: #333;
    }

    .btn-start, .btn-restart, .btn-home, .btn-next {
      display: block;
      width: 100%;
      padding: 1rem;
      margin: 1rem 0;
      border: none;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-start, .btn-restart {
      background: linear-gradient(135deg, #176b4a, #0f4a2f);
      color: white;
    }

    .btn-start:hover, .btn-restart:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(23, 107, 74, 0.4);
    }

    .btn-home {
      background: #f0f0f0;
      color: #333;
    }

    .btn-home:hover {
      background: #e0e0e0;
    }

    .btn-next {
      background: #176b4a;
      color: white;
      margin-top: 2rem;
    }

    .game-info {
      margin-top: 2rem;
      text-align: left;
    }

    .game-info h3 {
      margin: 1rem 0 0.5rem;
      color: #176b4a;
    }

    .game-info ul {
      margin: 0;
      padding-left: 1.5rem;
      line-height: 1.8;
    }

    .game-score {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .score-item {
      background: #f5f5f5;
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }

    .score-item span {
      display: block;
      color: #999;
      font-size: 0.85rem;
      margin-bottom: 0.5rem;
    }

    .score-item strong {
      display: block;
      font-size: 1.8rem;
      color: #176b4a;
    }

    .question {
      margin-bottom: 2rem;
    }

    .question h2 {
      margin: 0 0 1rem;
      color: #176b4a;
      font-size: 1.3rem;
    }

    .description {
      background: #f9f9f9;
      padding: 1rem;
      border-left: 4px solid #176b4a;
      border-radius: 8px;
      font-style: italic;
      margin-bottom: 1rem;
      line-height: 1.6;
    }

    .meta-hint {
      display: flex;
      gap: 1rem;
      font-size: 0.9rem;
      color: #666;
    }

    .options {
      display: grid;
      gap: 0.75rem;
      margin-bottom: 1rem;
    }

    .option-btn {
      padding: 1rem;
      background: white;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      text-align: left;
      cursor: pointer;
      font-size: 0.95rem;
      transition: all 0.2s ease;
      position: relative;
      color: #333;
    }

    .option-btn:hover:not(:disabled) {
      border-color: #176b4a;
      background: #f5f5f5;
    }

    .option-btn:disabled {
      opacity: 0.7;
    }

    .option-btn.correct {
      border-color: #4CAF50;
      background: #e8f5e9;
      color: #2e7d32;
    }

    .option-btn.incorrect {
      border-color: #f44336;
      background: #ffebee;
      color: #c62828;
    }

    .result {
      position: absolute;
      right: 1rem;
      top: 50%;
      transform: translateY(-50%);
      font-size: 1.2rem;
    }

    .game-over {
      text-align: center;
    }

    .game-over h2 {
      margin: 0 0 1.5rem;
      color: #176b4a;
      font-size: 1.8rem;
    }

    .final-score {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .score-display, .streak-display {
      background: #f5f5f5;
      padding: 1.5rem;
      border-radius: 8px;
    }

    .score-display span, .streak-display span {
      display: block;
      color: #999;
      margin-bottom: 0.5rem;
    }

    .score-display strong, .streak-display strong {
      display: block;
      font-size: 2.2rem;
      color: #176b4a;
    }

    .game-result {
      margin-bottom: 1.5rem;
    }

    .game-result p {
      font-size: 1.1rem;
      color: #333;
      margin: 0;
    }

    .game-actions {
      display: grid;
      gap: 0.75rem;
    }

    @media (max-width: 600px) {
      .games-container {
        padding: 1rem 0.5rem;
      }

      .game-menu, .game-board, .game-over {
        padding: 1.5rem;
      }

      .option-btn {
        font-size: 0.85rem;
      }
    }
  `]
})
export class GamesComponent implements OnInit {
  private data = inject(DataService);

  gameStarted = signal(false);
  gameState = signal<GameState>({
    currentEvent: null,
    options: [],
    score: 0,
    streak: 0,
    gameOver: false
  });
  selectedAnswer = signal<EventItem | null>(null);

  private allEvents: EventItem[] = [];
  private usedEventIds = new Set<string>();

  ngOnInit(): void {
    this.data.getEvents().subscribe(events => {
      // Use all events (including demo) for game variety
      this.allEvents = events.slice(0, 150).filter(e => e.title && e.description);
      console.log('Games: Loaded', this.allEvents.length, 'events');
    });
  }

  startGame(): void {
    this.gameStarted.set(true);
    this.gameState.set({
      currentEvent: null,
      options: [],
      score: 0,
      streak: 0,
      gameOver: false
    });
    this.usedEventIds.clear();
    this.selectedAnswer.set(null);
    this.nextQuestion();
  }

  nextQuestion(): void {
    if (this.allEvents.length < 4 || this.usedEventIds.size >= this.allEvents.length - 1) {
      this.gameState.update(s => ({ ...s, gameOver: true }));
      return;
    }

    const currentEvent = this.getRandomEvent();
    if (!currentEvent) {
      this.gameState.update(s => ({ ...s, gameOver: true }));
      return;
    }

    const options = [currentEvent];
    let attempts = 0;
    while (options.length < 4 && attempts < 20) {
      const random = this.getRandomEvent();
      if (random && !options.some(o => o.id === random.id)) {
        options.push(random);
      }
      attempts++;
    }

    if (options.length < 4) {
      this.gameState.update(s => ({ ...s, gameOver: true }));
      return;
    }

    this.gameState.update(s => ({
      ...s,
      currentEvent,
      options: options.sort(() => Math.random() - 0.5)
    }));
    this.selectedAnswer.set(null);
  }

  selectAnswer(option: EventItem): void {
    this.selectedAnswer.set(option);

    const isCorrect = option.id === this.gameState().currentEvent!.id;
    if (isCorrect) {
      this.gameState.update(s => ({
        ...s,
        score: s.score + 10,
        streak: s.streak + 1
      }));
    } else {
      this.gameState.update(s => ({
        ...s,
        streak: 0
      }));
    }
  }

  goHome(): void {
    window.location.href = '/events';
  }

  private getRandomEvent(): EventItem | null {
    const available = this.allEvents.filter(e => !this.usedEventIds.has(e.id));
    if (available.length === 0) return null;
    const event = available[Math.floor(Math.random() * available.length)];
    this.usedEventIds.add(event.id);
    return event;
  }
}
