import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-organizer-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="organizer-auth">
      <div class="auth-card">
        <h1>🎯 PromoAstana для Организаторов</h1>

        @if (!isLoggedIn()) {
          <div class="auth-tabs">
            <button [class.active]="isLogin()" (click)="isLogin.set(true)">Вход</button>
            <button [class.active]="!isLogin()" (click)="isLogin.set(false)">Регистрация</button>
          </div>

          <form (ngSubmit)="isLogin() ? login() : register()" class="auth-form">
            <input [(ngModel)]="email" name="email" type="email" placeholder="Email" required>
            <input [(ngModel)]="password" name="password" type="password" placeholder="Пароль" required>
            @if (!isLogin()) {
              <input [(ngModel)]="companyName" name="companyName" placeholder="Название организации" required>
            }
            <button type="submit">{{ isLogin() ? 'Вход' : 'Регистрация' }}</button>
          </form>

          @if (error()) {
            <div class="error">❌ {{ error() }}</div>
          }
        }

        @if (isLoggedIn()) {
          <div class="success">
            <p>✅ Вход выполнен: {{ email }}</p>
            <button (click)="logout()">Выход</button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .organizer-auth {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea, #764ba2);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }

    .auth-card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      max-width: 400px;
      width: 100%;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    h1 {
      margin: 0 0 1.5rem;
      text-align: center;
      font-size: 1.5rem;
      color: #333;
    }

    .auth-tabs {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .auth-tabs button {
      flex: 1;
      padding: 0.75rem;
      border: 2px solid #ddd;
      background: transparent;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s;
    }

    .auth-tabs button.active {
      border-color: #667eea;
      background: #667eea;
      color: white;
    }

    .auth-form {
      display: grid;
      gap: 1rem;
    }

    input, button {
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 1rem;
      font-family: inherit;
    }

    input {
      width: 100%;
      box-sizing: border-box;
    }

    input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    button[type="submit"] {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      font-weight: 600;
      cursor: pointer;
    }

    button[type="submit"]:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
    }

    .error {
      padding: 0.75rem;
      background: #ffebee;
      color: #c62828;
      border-radius: 8px;
      text-align: center;
    }

    .success {
      text-align: center;
    }

    .success p {
      margin: 0 0 1rem;
      color: #333;
    }

    .success button {
      width: 100%;
      background: #667eea;
      color: white;
      border: none;
      font-weight: 600;
      cursor: pointer;
    }

    .success button:hover {
      background: #764ba2;
    }
  `]
})
export class OrganizerAuthComponent {
  private router = inject(Router);

  email = '';
  password = '';
  companyName = '';

  isLogin = signal(true);
  error = signal('');
  isLoggedIn = signal(false);

  constructor() {
    this.checkAuthStatus();
  }

  checkAuthStatus(): void {
    const stored = localStorage.getItem('promo-organizer');
    if (stored) {
      const data = JSON.parse(stored);
      this.email = data.email;
      this.isLoggedIn.set(true);
      setTimeout(() => this.router.navigate(['/organizer/dashboard']), 1000);
    }
  }

  register(): void {
    if (!this.email || !this.password || !this.companyName) {
      this.error.set('Заполните все поля');
      return;
    }

    const data = { email: this.email, password: this.password, company: this.companyName };
    localStorage.setItem('promo-organizer', JSON.stringify(data));
    this.isLoggedIn.set(true);
  }

  login(): void {
    if (!this.email || !this.password) {
      this.error.set('Введите email и пароль');
      return;
    }

    const stored = localStorage.getItem('promo-organizer');
    if (!stored) {
      this.error.set('Пользователь не найден');
      return;
    }

    const data = JSON.parse(stored);
    if (data.email === this.email && data.password === this.password) {
      this.isLoggedIn.set(true);
    } else {
      this.error.set('Неверный email или пароль');
    }
  }

  logout(): void {
    localStorage.removeItem('promo-organizer');
    this.isLoggedIn.set(false);
    this.email = '';
    this.password = '';
  }
}
