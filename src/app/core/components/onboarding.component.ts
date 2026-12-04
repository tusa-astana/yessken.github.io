import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { I18nService } from '../services/i18n.service';

@Component({
  selector: 'app-onboarding',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (showOnboarding()) {
      <div class="onboarding-overlay">
        <div class="onboarding-modal">
          <button type="button" class="close-btn" (click)="dismiss()" aria-label="Close onboarding">×</button>

          <div [ngSwitch]="currentStep()" class="steps-container">
            <!-- Step 1: Welcome -->
            @switch(currentStep()) {
              @case(0) {
                <div class="step welcome-step">
                  <div class="step-icon">🎉</div>
                  <h2>{{ i18n.t('onboarding.welcome') }}</h2>
                  <p>{{ i18n.t('onboarding.subtitle') }}</p>
                  <button type="button" class="primary-btn" (click)="nextStep()">{{ i18n.t('onboarding.getStarted') }}</button>
                </div>
              }

              <!-- Step 2: Discover Events -->
              @case(1) {
                <div class="step feature-step">
                  <div class="step-icon">📅</div>
                  <h2>{{ i18n.t('onboarding.discoverTitle') }}</h2>
                  <p>{{ i18n.t('onboarding.discoverDesc') }}</p>
                  <div class="feature-list">
                    <div class="feature-item">🗓️ {{ i18n.t('onboarding.feature1') }}</div>
                    <div class="feature-item">🗺️ {{ i18n.t('onboarding.feature2') }}</div>
                    <div class="feature-item">🔍 {{ i18n.t('onboarding.feature3') }}</div>
                  </div>
                  <div class="button-group">
                    <button type="button" class="secondary-btn" (click)="prevStep()">{{ i18n.t('onboarding.back') || 'Назад' }}</button>
                    <button type="button" class="primary-btn" (click)="nextStep()">{{ i18n.t('onboarding.next') || 'Далее' }}</button>
                  </div>
                </div>
              }

              <!-- Step 3: Meet Friends -->
              @case(2) {
                <div class="step feature-step">
                  <div class="step-icon">👥</div>
                  <h2>{{ i18n.t('onboarding.friendsTitle') }}</h2>
                  <p>{{ i18n.t('onboarding.friendsDesc') }}</p>
                  <div class="feature-list">
                    <div class="feature-item">💬 {{ i18n.t('onboarding.feature4') }}</div>
                    <div class="feature-item">🎨 {{ i18n.t('onboarding.feature5') }}</div>
                    <div class="feature-item">📢 {{ i18n.t('onboarding.feature6') }}</div>
                  </div>
                  <div class="button-group">
                    <button type="button" class="secondary-btn" (click)="prevStep()">{{ i18n.t('onboarding.back') || 'Назад' }}</button>
                    <button type="button" class="primary-btn" (click)="nextStep()">{{ i18n.t('onboarding.next') || 'Далее' }}</button>
                  </div>
                </div>
              }

              <!-- Step 4: Get Started -->
              @case(3) {
                <div class="step final-step">
                  <div class="step-icon">🚀</div>
                  <h2>{{ i18n.t('onboarding.readyTitle') }}</h2>
                  <p>{{ i18n.t('onboarding.readyDesc') }}</p>
                  <div class="cta-links">
                    <a routerLink="/events" class="cta-link" (click)="dismiss()">
                      📅 {{ i18n.t('onboarding.exploreEvents') }}
                    </a>
                    <a routerLink="/interests" class="cta-link" (click)="dismiss()">
                      🎨 {{ i18n.t('onboarding.exploreInterests') }}
                    </a>
                  </div>
                  <button type="button" class="primary-btn" (click)="dismiss()">{{ i18n.t('onboarding.finish') }}</button>
                </div>
              }
            }

            <!-- Progress -->
            <div class="progress-dots">
              @for (i of [0, 1, 2, 3]; track i) {
                <button
                  type="button"
                  class="dot"
                  [class.active]="i === currentStep()"
                  (click)="goToStep(i)"
                  [attr.aria-label]="'Step ' + (i + 1)"
                ></button>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .onboarding-overlay {
      position: fixed;
      inset: 0;
      z-index: 999;
      display: grid;
      place-items: center;
      background: rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(4px);
      animation: fadeIn 0.3s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .onboarding-modal {
      position: relative;
      width: 90%;
      max-width: 420px;
      background: var(--tg-bg);
      border-radius: 20px;
      padding: 2.5rem 1.5rem 1.5rem;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: slideUp 0.4s ease-out;
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .close-btn {
      position: absolute;
      top: 1rem;
      right: 1rem;
      width: 2.5rem;
      height: 2.5rem;
      border: none;
      background: rgba(0, 0, 0, 0.1);
      border-radius: 50%;
      font-size: 1.5rem;
      cursor: pointer;
      transition: background 0.2s;
    }

    .close-btn:hover {
      background: rgba(0, 0, 0, 0.15);
    }

    .steps-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      text-align: center;
    }

    .step {
      animation: fadeIn 0.3s ease-out;
    }

    .step-icon {
      font-size: 3rem;
      margin: 0 0 1rem;
    }

    .step h2 {
      margin: 0 0 0.75rem;
      font-size: 1.5rem;
      color: var(--tg-text);
    }

    .step p {
      margin: 0 0 1.5rem;
      color: var(--tg-muted);
      line-height: 1.6;
      font-size: 0.95rem;
    }

    .feature-list {
      text-align: left;
      background: var(--tg-surface);
      border-radius: 12px;
      padding: 1rem;
      margin: 1rem 0;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .feature-item {
      color: var(--tg-text);
      font-size: 0.9rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .cta-links {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin: 1.5rem 0;
    }

    .cta-link {
      display: block;
      padding: 1rem;
      background: var(--tg-surface);
      border: 1px solid var(--tg-line);
      border-radius: 12px;
      color: var(--tg-text);
      text-decoration: none;
      font-weight: 500;
      transition: all 0.2s;
    }

    .cta-link:hover {
      border-color: var(--tg-button);
      background: color-mix(in srgb, var(--tg-button) 5%, var(--tg-surface));
    }

    .button-group {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
      margin-top: 1.5rem;
    }

    .primary-btn {
      padding: 0.75rem 1.5rem;
      background: var(--tg-button);
      color: var(--tg-button-text);
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
      font-size: 0.95rem;
    }

    .primary-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(23, 107, 74, 0.3);
    }

    .secondary-btn {
      padding: 0.75rem 1.5rem;
      background: var(--tg-surface);
      color: var(--tg-text);
      border: 1px solid var(--tg-line);
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 0.95rem;
    }

    .secondary-btn:hover {
      border-color: var(--tg-button);
      color: var(--tg-button);
    }

    .progress-dots {
      display: flex;
      justify-content: center;
      gap: 0.5rem;
      margin-top: 2rem;
    }

    .dot {
      width: 0.5rem;
      height: 0.5rem;
      border: none;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.1);
      cursor: pointer;
      transition: all 0.3s;
      padding: 0;
    }

    .dot.active {
      background: var(--tg-button);
      width: 1.5rem;
      border-radius: 999px;
    }

    :host-context(.dark-theme) .onboarding-modal {
      background: var(--tg-bg);
    }
  `]
})
export class OnboardingComponent {
  protected readonly i18n = inject(I18nService);
  currentStep = signal(0);
  showOnboarding = signal(false);

  constructor() {
    effect(() => {
      if (typeof window !== 'undefined') {
        const hasSeenOnboarding = localStorage.getItem('tusa-onboarding-v1');
        this.showOnboarding.set(!hasSeenOnboarding);
      }
    });
  }

  nextStep(): void {
    if (this.currentStep() < 3) {
      this.currentStep.update(s => s + 1);
    }
  }

  prevStep(): void {
    if (this.currentStep() > 0) {
      this.currentStep.update(s => s - 1);
    }
  }

  goToStep(step: number): void {
    this.currentStep.set(step);
  }

  dismiss(): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('tusa-onboarding-v1', 'true');
    }
    this.showOnboarding.set(false);
  }
}
