import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="skeleton-container">
      @for (i of [0, 1, 2, 3, 4, 5]; track i) {
        <div class="skeleton-card">
          <div class="skeleton-image"></div>
          <div class="skeleton-body">
            <div class="skeleton-line skeleton-title"></div>
            <div class="skeleton-line skeleton-text"></div>
            <div class="skeleton-line skeleton-text short"></div>
            <div class="skeleton-footer">
              <div class="skeleton-line skeleton-price"></div>
              <div class="skeleton-line skeleton-arrow"></div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .skeleton-container {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
      padding: 1rem 0;
      animation: fadeIn 0.3s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .skeleton-card {
      border-radius: 16px;
      overflow: hidden;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
    }

    .skeleton-image {
      width: 100%;
      aspect-ratio: 1.72;
      background: linear-gradient(90deg, var(--tg-line) 25%, rgba(255,255,255,0.1) 50%, var(--tg-line) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }

    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    .skeleton-body {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .skeleton-line {
      height: 12px;
      border-radius: 6px;
      background: linear-gradient(90deg, var(--tg-line) 25%, rgba(255,255,255,0.1) 50%, var(--tg-line) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }

    .skeleton-title {
      height: 20px;
      width: 85%;
    }

    .skeleton-text {
      width: 100%;
    }

    .skeleton-text.short {
      width: 60%;
    }

    .skeleton-footer {
      display: flex;
      justify-content: space-between;
      gap: 0.5rem;
      margin-top: 0.5rem;
      padding-top: 1rem;
      border-top: 1px solid var(--tg-line);
    }

    .skeleton-price {
      width: 60px;
      height: 14px;
    }

    .skeleton-arrow {
      width: 24px;
      height: 24px;
      border-radius: 50%;
    }

    @media (max-width: 768px) {
      .skeleton-container {
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 0.75rem;
      }
    }

    :host-context(.dark-theme) .skeleton-line {
      background: linear-gradient(90deg, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0.05) 75%);
    }
  `]
})
export class SkeletonLoaderComponent {
  @Input() count = 6;
}
