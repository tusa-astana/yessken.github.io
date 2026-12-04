import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="empty-state">
      <div class="empty-icon">{{ icon }}</div>
      <h3>{{ title }}</h3>
      <p>{{ message }}</p>
      @if (ctaText && ctaLink) {
        <a [routerLink]="ctaLink" class="cta-button">{{ ctaText }} →</a>
      }
    </div>
  `,
  styles: [`
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 3rem 1.5rem;
      min-height: 350px;
      border-radius: 16px;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05));
      border: 1px dashed var(--tg-line);
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    h3 {
      margin: 0 0 0.5rem;
      font-size: 1.5rem;
      color: var(--tg-text);
      font-weight: 700;
    }

    p {
      margin: 0 0 1.5rem;
      color: var(--tg-muted);
      font-size: 1rem;
      max-width: 400px;
    }

    .cta-button {
      display: inline-block;
      padding: 0.8rem 1.6rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border-radius: 999px;
      text-decoration: none;
      font-weight: 700;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
    }

    .cta-button:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
    }
  `]
})
export class EmptyStateComponent {
  @Input() icon = '😴';
  @Input() title = 'Ничего нет';
  @Input() message = 'Пока нет результатов. Попробуй позже!';
  @Input() ctaText = '';
  @Input() ctaLink = '';
}
