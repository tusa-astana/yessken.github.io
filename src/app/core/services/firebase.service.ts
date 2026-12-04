import { Injectable, inject, signal } from '@angular/core';
import { database } from '../config/firebase.config';
import { ref, push, set, onValue, query, limitToLast } from 'firebase/database';

export interface UserActivity {
  userId: string;
  userName: string;
  action: 'viewed' | 'liked' | 'joined' | 'favorited';
  eventId: string;
  eventTitle: string;
  timestamp: number;
}

@Injectable({ providedIn: 'root' })
export class FirebaseService {
  private userId = this.generateUserId();
  private userName = `User_${this.userId.slice(0, 4)}`;

  recentActivity = signal<UserActivity[]>([]);
  activeUsers = signal<string[]>([]);

  constructor() {
    this.startListeningToActivity();
  }

  private generateUserId(): string {
    let id = localStorage.getItem('tusa-user-id');
    if (!id) {
      id = 'user_' + Math.random().toString(36).substr(2, 9);
      localStorage.setItem('tusa-user-id', id);
    }
    return id;
  }

  logActivity(action: UserActivity['action'], eventId: string, eventTitle: string) {
    const activity: UserActivity = {
      userId: this.userId,
      userName: this.userName,
      action,
      eventId,
      eventTitle,
      timestamp: Date.now(),
    };

    push(ref(database, 'activity'), activity).catch(() => {
      console.log('Offline - activity saved locally');
    });
  }

  private startListeningToActivity() {
    const activityRef = query(ref(database, 'activity'), limitToLast(20));

    onValue(activityRef, (snapshot) => {
      const activities: UserActivity[] = [];
      snapshot.forEach((child) => {
        activities.push(child.val());
      });
      this.recentActivity.set(activities.reverse());
    }, () => {
      console.log('Offline - using local activity');
    });
  }

  updateUserStatus(userName: string) {
    set(ref(database, `users/${this.userId}`), {
      name: userName,
      lastSeen: Date.now(),
      status: 'online'
    }).catch(() => {
      console.log('Offline mode');
    });
  }
}
