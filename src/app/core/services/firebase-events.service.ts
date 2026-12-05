import { Injectable, signal, inject } from '@angular/core';
import { firebaseDb } from '../config/firebase';
import { ref, onValue, query, orderByChild, limitToLast } from 'firebase/database';
import { EventItem } from '../types/event.model';

@Injectable({ providedIn: 'root' })
export class FirebaseEventsService {
  newEvents = signal<EventItem[]>([]);

  constructor() {
    this.syncNewEvents();
  }

  private syncNewEvents() {
    try {
      const eventsRef = query(ref(firebaseDb, 'events'), orderByChild('createdAt'), limitToLast(50));
      onValue(eventsRef, (snapshot) => {
        const events: EventItem[] = [];
        snapshot.forEach((child) => {
          const event = child.val();
          if (event && !event.isDemo) {
            events.push({ ...event, id: child.key || event.id });
          }
        });
        this.newEvents.set(events.reverse());
      });
    } catch (e) {
      console.log('Firebase events sync failed (offline mode)');
    }
  }
}
