import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TelegramService } from '../../core/services/telegram.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <div class="login-header">
          <h1>🔐 Astana Party Astana</h1>
          <p>Login with your Telegram Account</p>
        </div>

        @if (!telegram.isInTelegram && !userLoggedIn()) {
          <div class="login-widget">
            <div id="telegram-login-astana_party_bot"
                 data-size="large"
                 data-userpic="true"
                 data-radius="20"
                 data-auth-url="https://tusa-7589f.web.app/?authenticated=true">
            </div>
          </div>
          <p class="login-hint">🤖 Or open Astana Party Bot: <a href="https://t.me/astana_party_bot" target="_blank">@astana_party_bot</a></p>
        } @else if (userLoggedIn()) {
          <div class="user-profile">
            <div class="user-avatar" [style.background-image]="'url(' + telegram.user?.photo_url + ')'"></div>
            <h2>{{ telegram.user?.first_name }} {{ telegram.user?.last_name }}</h2>
            <p>@{{ telegram.user?.username }}</p>
            <a href="/" class="btn-enter">📱 Enter Astana Party</a>
          </div>
        } @else {
          <div class="tg-info">
            <p>✅ You are in Telegram Mini App</p>
            <p class="user-name">{{ telegram.user?.first_name }} {{ telegram.user?.last_name }}</p>
            <a href="/" class="btn-enter">🚀 Launch Astana Party</a>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #176b4a 0%, #0f4a2f 100%);
      padding: 1rem;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    .login-card {
      background: white;
      border-radius: 20px;
      padding: 2.5rem;
      max-width: 400px;
      width: 100%;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      text-align: center;
    }

    .login-header h1 {
      margin: 0 0 0.5rem;
      font-size: 2.5rem;
      color: #176b4a;
    }

    .login-header p {
      margin: 0;
      color: #666;
      font-size: 1rem;
    }

    .login-widget {
      margin: 2rem 0;
      display: flex;
      justify-content: center;
    }

    .login-hint {
      margin-top: 2rem;
      color: #999;
      font-size: 0.9rem;
    }

    .login-hint a {
      color: #176b4a;
      text-decoration: none;
      font-weight: 600;
    }

    .user-profile {
      text-align: center;
    }

    .user-avatar {
      width: 100px;
      height: 100px;
      border-radius: 50%;
      margin: 0 auto 1.5rem;
      background-size: cover;
      background-position: center;
      border: 3px solid #176b4a;
    }

    .user-profile h2 {
      margin: 0 0 0.3rem;
      color: #176b4a;
      font-size: 1.5rem;
    }

    .user-profile p {
      margin: 0 0 2rem;
      color: #999;
      font-size: 0.9rem;
    }

    .tg-info {
      text-align: center;
    }

    .tg-info p {
      margin: 0.5rem 0;
      color: #666;
    }

    .user-name {
      font-weight: 600;
      color: #176b4a;
      font-size: 1.2rem;
      margin: 1rem 0 !important;
    }

    .btn-enter {
      display: inline-block;
      margin-top: 2rem;
      padding: 1rem 2rem;
      background: linear-gradient(135deg, #176b4a, #0f4a2f);
      color: white;
      text-decoration: none;
      border-radius: 12px;
      font-weight: 600;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      box-shadow: 0 4px 15px rgba(23, 107, 74, 0.3);
    }

    .btn-enter:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(23, 107, 74, 0.4);
    }

    .btn-enter:active {
      transform: scale(0.98);
    }

    @media (max-width: 600px) {
      .login-card {
        padding: 1.5rem;
      }

      .login-header h1 {
        font-size: 2rem;
      }

      .btn-enter {
        padding: 0.75rem 1.5rem;
      }
    }
  `]
})
export class LoginComponent implements OnInit {
  protected telegram = inject(TelegramService);
  userLoggedIn = signal(false);

  ngOnInit(): void {
    this.checkLoginStatus();

    // Load Telegram Login Widget script
    this.loadTelegramLoginWidget();
  }

  private checkLoginStatus(): void {
    const params = new URLSearchParams(window.location.search);
    if (params.get('authenticated') === 'true') {
      this.userLoggedIn.set(true);
      // Store authentication in localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('tusa-authenticated', 'true');
        localStorage.setItem('tusa-auth-time', Date.now().toString());
      }
    } else if (typeof window !== 'undefined') {
      const isAuth = localStorage.getItem('tusa-authenticated') === 'true';
      this.userLoggedIn.set(isAuth);
    }
  }

  private loadTelegramLoginWidget(): void {
    if (typeof window === 'undefined') return;

    // Load Telegram Login Widget script
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-login-widget.js?15';
    script.async = true;
    script.onload = () => {
      // Trigger widget rendering
      if ((window as any).Telegram?.Login?.render) {
        (window as any).Telegram.Login.render(
          document.getElementById('telegram-login-astana_party_bot')
        );
      }
    };
    document.body.appendChild(script);
  }
}
