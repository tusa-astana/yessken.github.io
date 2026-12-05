import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '../services/i18n.service';

@Component({
  selector: 'app-mobile-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="mobile-nav" role="navigation" aria-label="Мобильная навигация">
      <a routerLink="/events" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" class="nav-item">
        <span class="icon">📅</span>
        <span class="label">{{ i18n.t('nav.events') }}</span>
      </a>
      <button (click)="createEvent()" class="nav-item fab" type="button" title="Создать событие">
        <span class="icon">➕</span>
      </button>
      <a routerLink="/games" routerLinkActive="active" class="nav-item">
        <span class="icon">🎮</span>
        <span class="label">Games</span>
      </a>
      <a routerLink="/favorites" routerLinkActive="active" class="nav-item">
        <span class="icon">⭐</span>
        <span class="label">{{ i18n.t('nav.favorites') }}</span>
      </a>
    </nav>
  `,
  styles: [`
    .mobile-nav {
      display: none;
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: var(--tg-surface);
      border-top: 1px solid var(--tg-line);
      z-index: 999;
      justify-content: space-around;
      align-items: flex-end;
      padding: 0.5rem 0 env(safe-area-inset-bottom, 0);
      gap: 0;
    }

    @media (max-width: 768px) {
      .mobile-nav {
        display: flex;
      }
    }

    .nav-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.25rem;
      padding: 0.75rem 0.5rem;
      text-decoration: none;
      color: var(--tg-muted);
      cursor: pointer;
      border: none;
      background: none;
      font-size: 0.75rem;
      transition: all 0.2s ease;
      position: relative;
    }

    .nav-item::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      width: 0;
      height: 2px;
      background: var(--tg-button);
      transition: all 0.2s ease;
      transform: translateX(-50%);
    }

    .nav-item.active::after {
      width: 24px;
    }

    .nav-item:active {
      transform: scale(0.95);
    }

    .nav-item.active,
    .nav-item:hover {
      color: var(--tg-button);
    }

    .icon {
      font-size: 1.5rem;
      display: block;
      line-height: 1;
    }

    .label {
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }

    .fab {
      background: linear-gradient(135deg, var(--tg-button), #2196F3);
      color: white;
      border-radius: 50%;
      width: 56px;
      height: 56px;
      padding: 0;
      margin-bottom: 0.5rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      display: flex !important;
      align-items: center;
      justify-content: center;
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .fab:active {
      transform: scale(0.9);
    }

    .fab:hover {
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
      transform: scale(1.05);
      color: white;
    }

    .fab .label {
      display: none;
    }

    @supports (padding: max(0px)) {
      .mobile-nav {
        padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
      }
    }
  `]
})
export class MobileNavComponent {
  protected readonly i18n = inject(I18nService);

  createEvent(): void {
    window.location.href = '/create-event';
  }
}
