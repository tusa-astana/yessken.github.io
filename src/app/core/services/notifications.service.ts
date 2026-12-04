import { Injectable, inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificationsService {
  /**
   * Register for Web Push notifications
   * This sets up the hooks for event reminders
   */
  async requestNotificationPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      console.log('This browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }

    return false;
  }

  /**
   * Schedule a notification for event reminder
   */
  scheduleEventReminder(eventId: string, eventTitle: string, eventDate: string): void {
    if (Notification.permission !== 'granted') {
      return;
    }

    // Calculate time until event (simplified - in production would be more sophisticated)
    const eventTime = new Date(eventDate).getTime();
    const now = Date.now();
    const timeUntilEvent = eventTime - now;

    // Set reminder for 1 hour before event
    const reminderTime = timeUntilEvent - (60 * 60 * 1000);

    if (reminderTime > 0) {
      setTimeout(() => {
        this.showNotification(`⏰ Напоминание: ${eventTitle}`, {
          body: 'Событие начинается через час',
          icon: '/icon-192x192.png',
          badge: '/icon-192x192.png',
          tag: `event-${eventId}`,
          requireInteraction: false
        });
      }, reminderTime);
    }
  }

  /**
   * Show a push notification
   */
  private showNotification(title: string, options: NotificationOptions = {}): void {
    if (Notification.permission === 'granted') {
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({
          type: 'SHOW_NOTIFICATION',
          title,
          options
        });
      } else {
        new Notification(title, options);
      }
    }
  }

  /**
   * Get current notification permission status
   */
  getPermissionStatus(): NotificationPermission {
    return Notification.permission;
  }

  /**
   * Check if notifications are available
   */
  isNotificationSupported(): boolean {
    return 'Notification' in window && 'serviceWorker' in navigator;
  }
}
