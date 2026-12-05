import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../services/i18n.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="app-footer">
      <div class="footer-content">
        <div class="footer-section">
          <h3>Astana Party</h3>
          <p>{{ i18n.t('footer.description') }}</p>
        </div>
        <div class="footer-section">
          <h4>{{ i18n.t('footer.supportTitle') }}</h4>
          <ul>
            <li><a href="https://t.me/tusa_astana" target="_blank" rel="noopener noreferrer">Telegram Channel</a></li>
            <li><a href="https://t.me/astana_party_bot" target="_blank" rel="noopener noreferrer">Telegram Bot</a></li>
            <li><a href="https://t.me/astana_party_bot?start=donate" target="_blank" rel="noopener noreferrer">{{ i18n.t('footer.donate') }}</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Навигация</h4>
          <ul>
            <li><a routerLink="/events">События</a></li>
            <li><a routerLink="/favorites">❤️ {{ i18n.t('nav.favorites') }}</a></li>
            <li><a routerLink="/trending">🔥 Популярное</a></li>
            <li><a routerLink="/analytics">📊 Статистика</a></li>
            <li><a routerLink="/meetups">Вместе</a></li>
          </ul>
        </div>
        <div class="footer-section">
          <h4>Развлечения</h4>
          <ul>
            <li><a routerLink="/roulette">🎰 Удачи!</a></li>
            <li><a routerLink="/discover">🔍 Discover</a></li>
            <li><a routerLink="/badges">🏆 Достижения</a></li>
            <li><a routerLink="/social">👥 Друзья</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Astana Party. {{ i18n.t('footer.madeWith') }} ❤️</p>
        <p class="footer-note">{{ i18n.t('footer.note') }}</p>
      </div>
    </footer>
  `,
  styles: [`
    .app-footer {
      margin-top: 3rem;
      padding: 2rem 1.25rem 1rem;
      background: var(--tg-bg);
      border-top: 1px solid var(--tg-line);
      color: var(--tg-muted);
      font-size: 0.85rem;
      line-height: 1.6;
    }

    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .footer-section h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1rem;
      font-weight: 600;
      color: var(--tg-text);
    }

    .footer-section h4 {
      margin: 0 0 0.5rem 0;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--tg-text);
    }

    .footer-section p {
      margin: 0;
      font-size: 0.8rem;
      line-height: 1.5;
    }

    .footer-section ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .footer-section ul li {
      margin: 0.4rem 0;
    }

    .footer-section a {
      color: var(--tg-button);
      text-decoration: none;
      transition: opacity 0.2s;
    }

    .footer-section a:hover {
      opacity: 0.8;
    }

    .footer-bottom {
      max-width: 1200px;
      margin: 0 auto;
      text-align: center;
      padding-top: 1.5rem;
      border-top: 1px solid var(--tg-line);
      font-size: 0.75rem;
    }

    .footer-bottom p {
      margin: 0.3rem 0;
    }

    .footer-note {
      font-size: 0.7rem;
      color: var(--tg-muted);
      opacity: 0.7;
    }

    @media (max-width: 600px) {
      .app-footer {
        padding: 1.5rem 1rem 1rem;
      }

      .footer-content {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
    }

    :host-context(.dark-theme) .app-footer {
      background: rgba(9, 13, 22, 0.5);
      border-top-color: rgba(190, 211, 232, 0.18);
    }
  `]
})
export class FooterComponent {
  protected readonly i18n = inject(I18nService);
}
