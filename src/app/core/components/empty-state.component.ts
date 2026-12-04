import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="empty-state">
      <div class="empty-icon">{{ icon }}</div>
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
      @if (actionLink) {
        <a [routerLink]="actionLink" class="action-btn">{{ actionLabel }}</a>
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
      min-height: 300px;
      background: var(--tg-surface);
      border: 1px dashed var(--tg-line);
      border-radius: 16px;
      animation: fadeIn 0.3s ease-out;
    }

    .empty-icon {
      font-size: 3.5rem;
      margin-bottom: 1rem;
      animation: float 3s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    h3 {
      margin: 0 0 0.5rem;
      font-size: 1.3rem;
      color: var(--tg-text);
    }

    p {
      margin: 0 0 1.5rem;
      color: var(--tg-muted);
      font-size: 0.95rem;
      max-width: 300px;
      line-height: 1.6;
    }

    .action-btn {
      display: inline-block;
      padding: 0.7rem 1.5rem;
      background: var(--tg-button);
      color: var(--tg-button-text);
      border-radius: 10px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.2s ease;
    }

    .action-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(23, 107, 74, 0.3);
    }
  `]
})
export class EmptyStateComponent {
  @Input() icon = '🎉';
  @Input() title = 'Nothing here yet';
  @Input() description = 'Check back later or explore other sections';
  @Input() actionLabel = 'Explore';
  @Input() actionLink: string | null = null;
}
