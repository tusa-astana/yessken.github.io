import { Component, inject, input } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { I18nService } from '../services/i18n.service';

type MobileTab = 'events' | 'meetups' | 'favorites' | 'games' | 'profile' | 'calendar' | 'interests';

@Component({
  selector: 'app-mobile-nav',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="mobile-nav" [attr.aria-label]="i18n.t('nav.mainAria')">
      <a routerLink="/events" class="nav-item" [class.active]="isActive('events')" [attr.aria-current]="isActive('events') ? 'page' : null">
        <span class="icon" aria-hidden="true">📅</span>
        <span class="label">{{ i18n.t('nav.events') }}</span>
      </a>
      <a routerLink="/meetups" class="nav-item" [class.active]="isActive('meetups')" [attr.aria-current]="isActive('meetups') ? 'page' : null">
        <span class="icon" aria-hidden="true">🤝</span>
        <span class="label">{{ i18n.t('nav.meetups') }}</span>
      </a>
      <button (click)="createEvent()" class="nav-item fab" type="button" [attr.aria-label]="i18n.t('nav.create')" [title]="i18n.t('nav.create')">
        <span class="icon" aria-hidden="true">➕</span>
      </button>
      <a routerLink="/favorites" class="nav-item" [class.active]="isActive('favorites')" [attr.aria-current]="isActive('favorites') ? 'page' : null">
        <span class="icon" aria-hidden="true">⭐</span>
        <span class="label">{{ i18n.t('nav.favorites') }}</span>
      </a>
      <a routerLink="/profile" class="nav-item" [class.active]="isActive('profile')" [attr.aria-current]="isActive('profile') ? 'page' : null">
        <span class="icon" aria-hidden="true">👤</span>
        <span class="label">{{ i18n.t('nav.profile') }}</span>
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
  private readonly router = inject(Router);

  readonly activeTab = input<MobileTab>('events');

  protected isActive(tab: 'events' | 'meetups' | 'favorites' | 'profile'): boolean {
    const active = this.activeTab();
    // Сообщества по интересам — часть раздела «Вместе»
    return tab === 'meetups' ? active === 'meetups' || active === 'interests' : active === tab;
  }

  createEvent(): void {
    void this.router.navigate(['/create-event']);
  }
}
