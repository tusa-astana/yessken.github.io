import { Injectable, inject } from '@angular/core';
import { ToastService } from './toast.service';
import type { EventItem } from '../types/event.model';

@Injectable({ providedIn: 'root' })
export class ShareService {
  private toast = inject(ToastService);

  shareEvent(event: EventItem): void {
    if (typeof navigator === 'undefined') return;

    const text = `${event.title}\n📅 ${event.date} ⏰ ${event.time}\n📍 ${event.place}`;
    const url = typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}#/events/${event.id}` : '';

    if (navigator.share) {
      navigator.share({ title: 'Astana Party', text, url }).catch(() => {});
    } else {
      this.copyToClipboard(url);
    }
  }

  shareToTelegram(event: EventItem): void {
    const text = `${event.title}\n📅 ${event.date} ${event.time}\n📍 ${event.place}`;
    const url = typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}#/events/${event.id}` : '';
    const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;

    if (typeof window !== 'undefined') {
      window.open(telegramUrl, '_blank');
    }
  }

  copyToClipboard(text: string): void {
    if (typeof navigator === 'undefined') return;

    navigator.clipboard.writeText(text)
      .then(() => this.toast.success('Ссылка скопирована'))
      .catch(() => this.toast.error('Ошибка при копировании'));
  }
}
