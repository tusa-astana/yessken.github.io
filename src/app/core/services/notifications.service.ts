import { Injectable, signal } from '@angular/core';
import { firebaseMessaging } from '../config/firebase';

@Injectable({ providedIn: 'root' })
export class NotificationsService {
  fcmToken = signal<string | null>(null);

  async requestNotificationPermission(): Promise<boolean> {
    if (!('Notification' in window)) {
      console.log('This browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      this.registerFCM();
      return true;
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        this.registerFCM();
      }
      return permission === 'granted';
    }

    return false;
  }

  private async registerFCM(): Promise<void> {
    if (!firebaseMessaging) return;

    try {
      const { getToken, onMessage } = await import('firebase/messaging');
      const token = await getToken(firebaseMessaging, {
        vapidKey: 'BH2n8A...' // Placeholder - set in Firebase Console
      });

      if (token) {
        this.fcmToken.set(token);
        // Save to localStorage for server-side delivery
        localStorage.setItem('tusa-fcm-token', token);

        // Listen for messages
        onMessage(firebaseMessaging, (payload) => {
          console.log('Message received:', payload);
          if (payload.notification) {
            this.showNotification(payload.notification.title || 'Astana Party', {
              body: payload.notification.body,
              icon: '/icon-192x192.png',
            });
          }
        });
      }
    } catch (error) {
      console.log('FCM registration failed:', error);
    }
  }

  scheduleEventReminder(eventId: string, eventTitle: string, eventDate: string): void {
    if (Notification.permission !== 'granted') {
      return;
    }

    const eventTime = new Date(eventDate).getTime();
    const now = Date.now();
    const timeUntilEvent = eventTime - now;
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

  getPermissionStatus(): NotificationPermission {
    return Notification.permission;
  }

  isNotificationSupported(): boolean {
    return 'Notification' in window && 'serviceWorker' in navigator;
  }
}
