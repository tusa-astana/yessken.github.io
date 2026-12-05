import { Component, inject, signal, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';
import type { EventItem } from '../types/event.model';

@Component({
  selector: 'app-hot-carousel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="carousel-container">
      <div class="carousel-header">
        <h2>🔥 ЯРКИЕся события - листай!</h2>
        <div class="carousel-dots">
          @for (item of hotEvents; track item.id; let i = $index) {
            <button
              class="dot"
              [class.active]="currentIndex() === i"
              (click)="scrollToIndex(i)"
              [attr.aria-label]="'Событие ' + (i + 1)"
            ></button>
          }
        </div>
      </div>

      <div class="carousel" #carousel>
        <div class="carousel-track" [style.transform]="'translateX(' + (-currentIndex() * 100) + '%)'">
          @for (event of hotEvents; track event.id) {
            <a [href]="'/events/' + event.id" class="carousel-card">
              <div class="card-image">
                <img [src]="event.imageUrl" [alt]="event.title" loading="lazy" />
                <div class="fire-badge">🔥</div>
              </div>
              <div class="card-content">
                <h4>{{ event.title }}</h4>
                <p class="time">⏰ {{ event.time }} • {{ event.date }}</p>
                <p class="place">📍 {{ event.place }}</p>
                <p class="price">{{ event.price === 0 ? 'Бесплатно' : event.price ? event.price + ' ₸' : 'Цена у организатора' }}</p>
              </div>
            </a>
          }
        </div>
      </div>

      <div class="carousel-controls">
        <button class="control-btn prev" (click)="prev()" aria-label="Предыдущее">◀️</button>
        <button class="control-btn next" (click)="next()" aria-label="Следующее">▶️</button>
      </div>
    </div>
  `,
  styles: [`
    .carousel-container {
      max-width: 1200px;
      margin: 2rem auto;
      padding: 0 1.25rem;
    }

    .carousel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .carousel-header h2 {
      margin: 0;
      font-size: clamp(1.5rem, 4vw, 2rem);
      font-weight: 800;
      background: linear-gradient(135deg, #ff6b35, #f7931e);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .carousel-dots {
      display: flex;
      gap: 0.5rem;
    }

    .dot {
      width: 8px;
      height: 8px;
      border: none;
      border-radius: 50%;
      background: var(--tg-line);
      cursor: pointer;
      transition: all 0.3s ease;
      padding: 0;
    }

    .dot.active {
      background: #ff6b35;
      transform: scale(1.3);
    }

    .carousel {
      position: relative;
      overflow: hidden;
      border-radius: 16px;
      background: var(--tg-bg);
    }

    .carousel-track {
      display: flex;
      transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .carousel-card {
      flex: 0 0 100%;
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: inherit;
      border-radius: 16px;
      overflow: hidden;
      background: var(--tg-surface);
      transition: all 0.3s ease;
    }

    .carousel-card:hover {
      transform: scale(0.98);
    }

    .card-image {
      position: relative;
      aspect-ratio: 2 / 1;
      overflow: hidden;
      background: linear-gradient(135deg, #667eea, #764ba2);
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }

    .carousel-card:hover .card-image img {
      transform: scale(1.05);
    }

    .card-image::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.4));
    }

    .fire-badge {
      position: absolute;
      top: 1rem;
      left: 1rem;
      font-size: 2rem;
      animation: float-fire 3s ease-in-out infinite;
      text-shadow: 0 0 10px rgba(255, 107, 53, 0.8);
      z-index: 2;
    }

    @keyframes float-fire {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-8px) scale(1.1); }
    }

    .card-content {
      padding: 1.5rem;
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .card-content h4 {
      margin: 0;
      font-size: 1.3rem;
      font-weight: 800;
      line-height: 1.2;
      color: var(--tg-text);
    }

    .card-content p {
      margin: 0;
      font-size: 0.95rem;
      color: var(--tg-muted);
    }

    .price {
      margin-top: auto;
      font-weight: 700;
      color: #ff6b35;
      font-size: 1.1rem;
    }

    .carousel-controls {
      display: flex;
      justify-content: center;
      gap: 1rem;
      margin-top: 1.5rem;
    }

    .control-btn {
      width: 44px;
      height: 44px;
      border: none;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
    }

    .control-btn:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
    }

    .control-btn:active {
      transform: scale(0.9);
    }

    @media (max-width: 768px) {
      .carousel-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 1rem;
      }

      .carousel-dots {
        width: 100%;
        justify-content: flex-start;
      }

      .control-btn {
        width: 40px;
        height: 40px;
        font-size: 1.3rem;
      }
    }
  `]
})
export class HotCarouselComponent implements AfterViewInit {
  protected data = inject(DataService);

  hotEvents: EventItem[] = [];
  currentIndex = signal(0);
  @ViewChild('carousel') carouselRef!: ElementRef;

  ngOnInit(): void {
    this.data.getEvents().subscribe(events => {
      this.hotEvents = events.filter(e => e.isHot).slice(0, 10);
    });
  }

  ngAfterViewInit(): void {
    // Auto-scroll
    setInterval(() => {
      if (this.hotEvents.length > 0) {
        this.currentIndex.set((this.currentIndex() + 1) % this.hotEvents.length);
      }
    }, 5000);
  }

  next(): void {
    this.currentIndex.set((this.currentIndex() + 1) % this.hotEvents.length);
  }

  prev(): void {
    this.currentIndex.set((this.currentIndex() - 1 + this.hotEvents.length) % this.hotEvents.length);
  }

  scrollToIndex(index: number): void {
    this.currentIndex.set(index);
  }

  ngOnInit2(): void {
    // Auto-advance carousel
    const interval = setInterval(() => {
      if (this.hotEvents.length > 0) {
        this.next();
      }
    }, 6000);
  }
}
