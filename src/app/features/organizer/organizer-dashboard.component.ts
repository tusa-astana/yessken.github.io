import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

interface PromoEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  platforms: string[];
  status: 'draft' | 'published';
}

@Component({
  selector: 'app-organizer-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="dashboard">
      <header class="header">
        <h1>🎯 PromoAstana</h1>
        <button (click)="logout()" class="btn-logout">Выход</button>
      </header>

      <main class="main">
        <section class="form-section">
          <h2>Создать мероприятие</h2>
          <form (ngSubmit)="saveEvent()" class="event-form">
            <input [(ngModel)]="currentEvent.title" name="title" placeholder="Название события" required>
            <textarea [(ngModel)]="currentEvent.description" name="description" placeholder="Описание" required></textarea>
            <input [(ngModel)]="currentEvent.date" name="date" type="date" required>
            <input [(ngModel)]="currentEvent.time" name="time" type="time" required>
            <input [(ngModel)]="currentEvent.location" name="location" placeholder="Место" required>

            <div class="platforms">
              <label>
                <input type="checkbox" value="telegram" (change)="togglePlatform('telegram')"> Telegram
              </label>
              <label>
                <input type="checkbox" value="instagram" (change)="togglePlatform('instagram')"> Instagram
              </label>
            </div>

            <button type="submit" class="btn-primary">{{ editingId ? '✏️ Обновить' : '➕ Создать' }}</button>
            @if (editingId) {
              <button type="button" (click)="cancelEdit()" class="btn-secondary">Отмена</button>
            }
          </form>
        </section>

        <section class="events-section">
          <h2>Мои события ({{ events().length }})</h2>
          @if (events().length === 0) {
            <p class="empty">Нет событий. Создай первое! 🚀</p>
          } @else {
            <div class="events-list">
              @for (event of events(); track event.id) {
                <div class="event-card">
                  <div class="event-info">
                    <h3>{{ event.title }}</h3>
                    <p class="meta">📅 {{ event.date }} {{ event.time }} | 📍 {{ event.location }}</p>
                    <p class="status" [class.draft]="event.status === 'draft'">
                      {{ event.status === 'draft' ? '📝 Черновик' : '✅ Опубликовано' }}
                    </p>
                  </div>
                  <div class="actions">
                    @if (event.status === 'draft') {
                      <button (click)="publishEvent(event)" class="btn-publish">🚀 Опубликовать</button>
                      <button (click)="editEvent(event)" class="btn-edit">✏️</button>
                    }
                    <button (click)="deleteEvent(event.id)" class="btn-delete">🗑️</button>
                  </div>
                </div>
              }
            </div>
          }
        </section>
      </main>
    </div>
  `,
  styles: [`
    * { box-sizing: border-box; }

    .dashboard {
      min-height: 100vh;
      background: #f5f5f5;
    }

    .header {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    .header h1 { margin: 0; font-size: 1.5rem; }

    .btn-logout {
      padding: 0.5rem 1rem;
      background: rgba(255, 255, 255, 0.2);
      color: white;
      border: 1px solid white;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
    }

    .main {
      max-width: 1000px;
      margin: 0 auto;
      padding: 2rem 1rem;
    }

    section {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      margin-bottom: 2rem;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    h2 {
      margin-top: 0;
      margin-bottom: 1.5rem;
      color: #333;
    }

    .event-form {
      display: grid;
      gap: 1rem;
    }

    input, textarea {
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-family: inherit;
      font-size: 1rem;
    }

    input:focus, textarea:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    textarea {
      resize: vertical;
      min-height: 80px;
    }

    .platforms {
      display: flex;
      gap: 1.5rem;
    }

    .platforms label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
    }

    .btn-primary, .btn-secondary, .btn-publish, .btn-edit, .btn-delete {
      padding: 0.75rem 1rem;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s;
    }

    .btn-primary {
      background: #667eea;
      color: white;
    }

    .btn-primary:hover {
      background: #764ba2;
    }

    .btn-secondary {
      background: #ddd;
      color: #333;
    }

    .empty {
      text-align: center;
      color: #999;
      padding: 2rem;
    }

    .events-list {
      display: grid;
      gap: 1rem;
    }

    .event-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      border: 1px solid #eee;
      border-radius: 8px;
      background: #fafafa;
    }

    .event-info h3 {
      margin: 0 0 0.5rem;
      color: #333;
    }

    .meta {
      margin: 0 0 0.5rem;
      color: #666;
      font-size: 0.9rem;
    }

    .status {
      margin: 0;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .status.draft { color: #ff9800; }

    .actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn-publish {
      background: #4CAF50;
      color: white;
      padding: 0.5rem 1rem;
      font-size: 0.9rem;
    }

    .btn-edit, .btn-delete {
      padding: 0.5rem 0.75rem;
      font-size: 1rem;
      background: #f0f0f0;
      border: 1px solid #ddd;
    }

    .btn-edit:hover {
      background: #667eea;
      color: white;
    }

    .btn-delete:hover {
      background: #f44336;
      color: white;
    }
  `]
})
export class OrganizerDashboardComponent implements OnInit {
  private router = inject(Router);

  events = signal<PromoEvent[]>([]);
  currentEvent: PromoEvent = {
    id: '',
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    platforms: [],
    status: 'draft'
  };
  editingId: string | null = null;

  constructor() {}

  ngOnInit() {
    this.loadEvents();
  }

  loadEvents() {
    const stored = localStorage.getItem('promo-events');
    if (stored) {
      this.events.set(JSON.parse(stored));
    }
  }

  saveEvent() {
    if (!this.currentEvent.title || !this.currentEvent.date || !this.currentEvent.location) {
      alert('Заполните обязательные поля');
      return;
    }

    const list = this.events();
    if (this.editingId) {
      const idx = list.findIndex(e => e.id === this.editingId);
      if (idx >= 0) list[idx] = { ...this.currentEvent, id: this.editingId };
    } else {
      this.currentEvent.id = Date.now().toString();
      list.push({ ...this.currentEvent });
    }

    this.events.set([...list]);
    localStorage.setItem('promo-events', JSON.stringify(this.events()));
    this.resetForm();
  }

  editEvent(event: PromoEvent) {
    this.currentEvent = { ...event };
    this.editingId = event.id;
  }

  cancelEdit() {
    this.resetForm();
  }

  deleteEvent(id: string) {
    if (!confirm('Удалить событие?')) return;
    this.events.set(this.events().filter(e => e.id !== id));
    localStorage.setItem('promo-events', JSON.stringify(this.events()));
  }

  publishEvent(event: PromoEvent) {
    const list = this.events();
    const idx = list.findIndex(e => e.id === event.id);
    if (idx >= 0) {
      list[idx].status = 'published';
      this.events.set([...list]);
      localStorage.setItem('promo-events', JSON.stringify(this.events()));
      alert('✅ Опубликовано!');
    }
  }

  togglePlatform(platform: string) {
    if (this.currentEvent.platforms.includes(platform)) {
      this.currentEvent.platforms = this.currentEvent.platforms.filter(p => p !== platform);
    } else {
      this.currentEvent.platforms.push(platform);
    }
  }

  logout() {
    localStorage.removeItem('promo-organizer');
    this.router.navigate(['/organizer/auth']);
  }

  private resetForm() {
    this.currentEvent = {
      id: '',
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      platforms: [],
      status: 'draft'
    };
    this.editingId = null;
  }
}
