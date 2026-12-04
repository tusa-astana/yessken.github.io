import { Injectable, signal, inject } from '@angular/core';
import { firebaseDb } from '../config/firebase';
import { ref, push, onValue, query, limitToLast } from 'firebase/database';

@Injectable({ providedIn: 'root' })
export class FirebaseSyncService {
  private userId = this.generateUserId();
  recentActivity = signal<any[]>([]);

  constructor() {
    this.syncActivity();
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
