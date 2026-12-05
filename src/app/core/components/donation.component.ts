import { Component, inject } from '@angular/core';
import { I18nService } from '../services/i18n.service';

@Component({
  selector: 'app-donation',
  standalone: true,
  template: `
    <div class="donation-container">
      <div class="donation-content">
        <h3>{{ i18n.t('donation.title') }}</h3>
        <p>{{ i18n.t('donation.message') }}</p>
        <a href="https://t.me/astana_party_bot?start=donate" target="_blank" rel="noopener noreferrer" class="donation-link">
          {{ i18n.t('donation.button') }}
        </a>
      </div>
    </div>
  `,
  styles: [`
    .donation-container {
      margin: 1.5rem 0;
      padding: 1rem;
      background: linear-gradient(135deg, rgba(255, 193, 7, 0.1) 0%, rgba(255, 152, 0, 0.1) 100%);
      border: 1px solid rgba(255, 193, 7, 0.3);
      border-radius: 12px;
      text-align: center;
    }

    .donation-content h3 {
      margin: 0 0 0.5rem 0;
      font-size: 1.1rem;
      color: var(--text-primary);
    }

    .donation-content p {
      margin: 0 0 1rem 0;
      font-size: 0.95rem;
      color: var(--text-secondary);
      line-height: 1.4;
    }

    .donation-link {
      display: inline-block;
      padding: 0.6rem 1.5rem;
      background: linear-gradient(135deg, #FFC107 0%, #FF9800 100%);
      color: rgba(0, 0, 0, 0.87);
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      transition: transform 0.2s, box-shadow 0.2s;
      cursor: pointer;
    }

    .donation-link:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);
    }

    .donation-link:active {
      transform: translateY(0);
    }

    :host-context(.dark-theme) .donation-container {
      background: linear-gradient(135deg, rgba(255, 193, 7, 0.08) 0%, rgba(255, 152, 0, 0.08) 100%);
      border-color: rgba(255, 193, 7, 0.2);
    }
  `]
})
export class DonationComponent {
  protected readonly i18n = inject(I18nService);
}
