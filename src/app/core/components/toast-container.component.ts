import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast" [class]="'toast-' + toast.type" @:animate.in>
          <div class="toast-content">
            <span class="toast-icon">
              @switch(toast.type) {
                @case('success') { ✓ }
                @case('error') { ✕ }
                @case('info') { ℹ }
              }
            </span>
            <span class="toast-message">{{ toast.message }}</span>
          </div>
          <button type="button" class="toast-close" (click)="toastService.dismiss(toast.id)" aria-label="Close">×</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: calc(5.5rem + env(safe-area-inset-bottom));
      right: 1rem;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      pointer-events: none;
    }

    .toast {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 1rem 1.25rem;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      pointer-events: auto;
      animation: slideInRight 0.3s ease-out;
      max-width: 400px;
    }

    @keyframes slideInRight {
      from {
        opacity: 0;
        transform: translateX(100px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .toast-content {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex: 1;
    }

    .toast-icon {
      flex: 0 0 auto;
      font-weight: bold;
      font-size: 1.1rem;
      display: grid;
      place-items: center;
      width: 24px;
      height: 24px;
      border-radius: 50%;
    }

    .toast-success .toast-icon {
      background: rgba(76, 175, 80, 0.2);
      color: #4caf50;
    }

    .toast-error .toast-icon {
      background: rgba(244, 67, 54, 0.2);
      color: #f44336;
    }

    .toast-info .toast-icon {
      background: rgba(33, 150, 243, 0.2);
      color: #2196f3;
    }

    .toast-message {
      font-size: 0.95rem;
      color: var(--tg-text);
      line-height: 1.4;
    }

    .toast-close {
      flex: 0 0 auto;
      border: none;
      background: none;
      color: var(--tg-muted);
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0;
      width: 24px;
      height: 24px;
      display: grid;
      place-items: center;
      transition: color 0.2s;
    }

    .toast-close:hover {
      color: var(--tg-text);
    }

    @media (max-width: 600px) {
      .toast-container {
        right: 0.5rem;
        bottom: calc(5.5rem + 0.5rem + env(safe-area-inset-bottom));
        left: 0.5rem;
      }

      .toast {
        max-width: none;
      }
    }

    :host-context(.dark-theme) .toast {
      background: var(--tg-bg);
    }
  `]
})
export class ToastContainerComponent {
  protected readonly toastService = inject(ToastService);
}
