import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EventUtilsService {
  getCategoryIcon(category: string): string {
    const icons: Record<string, string> = {
      'концерт': '🎵',
      'вечеринка': '🎉',
      'развлечения': '🎬',
      'спорт': '🏃',
      'выставка': '🎨',
      'брunch': '☕',
      'опера': '🎭',
      'мастер-класс': '✏️',
      'конференция': '💬',
      'семинар': '📚',
      'кино': '🎬',
      'театр': '🎪',
    };
    return icons[category.toLowerCase()] || '✳️';
  }

  getTimeLabel(date: string): string {
    const eventDate = new Date(`${date}T12:00:00`);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    const eventDateStr = eventDate.toDateString();
    const todayStr = today.toDateString();
    const tomorrowStr = tomorrow.toDateString();

    if (eventDateStr === todayStr) return '🔴 Сегодня';
    if (eventDateStr === tomorrowStr) return '⏰ Завтра';
    if (eventDate < nextWeek) return '📅 Эту неделю';
    return '📅';
  }

  getTimeEmoji(date: string): string {
    const eventDate = new Date(`${date}T12:00:00`);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    const eventDateStr = eventDate.toDateString();
    const todayStr = today.toDateString();
    const tomorrowStr = tomorrow.toDateString();

    if (eventDateStr === todayStr) return '🔴';
    if (eventDateStr === tomorrowStr) return '⏰';
    if (eventDate < nextWeek) return '📅';
    return '📅';
  }

  getDaysUntil(date: string): number {
    const eventDate = new Date(`${date}T12:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    eventDate.setHours(0, 0, 0, 0);
    return Math.ceil((eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  }
}
