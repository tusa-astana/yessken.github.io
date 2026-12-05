import { Injectable, signal, inject } from '@angular/core';
import { firebaseDb } from '../config/firebase';
import { ref, push, onValue, query, limitToLast } from 'firebase/database';

@Injectable({ providedIn: 'root' })
export class FirebaseSyncService {
  private userId = this.generateUserId();
  recentActivity = signal<any[]>([]);

  constructor() {
    this.syncActivity();
    this.trackMonthlyUser(); // Добавлено: отслеживание monthly users
  }

  private trackMonthlyUser() {
    try {
      const now = new Date();
      const monthKey = `monthly_${now.getFullYear()}_${now.getMonth()}`;
      const userKey = `${monthKey}_${this.userId}`;

      // Проверяем есть ли этот юзер в этом месяце
      const userRef = ref(firebaseDb, `monthly_users/${userKey}`);
      const lastVisit = localStorage.getItem(`last_visit_${monthKey}`);

      if (!lastVisit || parseInt(lastVisit) < now.getTime() - 86400000) {
        // Первый визит в этот день этого месяца
        push(ref(firebaseDb, `monthly_users/${monthKey}`), {
          userId: this.userId,
          timestamp: Date.now(),
          appVersion: '1.0.0'
        });

        localStorage.setItem(`last_visit_${monthKey}`, now.getTime().toString());
      }
    } catch (e) {
      console.error('Error tracking monthly user:', e);
    }
  }

  private generateUserId(): string {
    let id = localStorage.getItem('tusa-user-id');
    if (!id) {
      id = 'user_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('tusa-user-id', id);
    }
    return id;
  }

  logActivity(action: string, eventId: string, eventTitle: string) {
    try {
      push(ref(firebaseDb, 'activity'), {
        userId: this.userId,
        action,
        eventId,
        eventTitle,
        timestamp: Date.now(),
      });
    } catch (e) {
      // Offline mode - silently fail
    }
  }

  private syncActivity() {
    try {
      const activityRef = query(ref(firebaseDb, 'activity'), limitToLast(10));
      onValue(activityRef, (snapshot) => {
        const activities: any[] = [];
        snapshot.forEach((child) => {
          activities.push(child.val());
        });
        this.recentActivity.set(activities.reverse());
      });
    } catch (e) {
      // Offline mode
    }
  }
}
