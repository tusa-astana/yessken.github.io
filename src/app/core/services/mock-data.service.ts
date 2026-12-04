import { Injectable } from '@angular/core';
import { EventItem, Ticket } from '../types/event.model';

@Injectable({ providedIn: 'root' })
export class MockDataService {
  private demoDate(daysAhead: number): string {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private events: EventItem[] = [
    // КОНЦЕРТЫ И ЖИВАЯ МУЗЫКА
    {
      id: '1',
      title: '🎸 Концерт Гарика Сукачева',
      description: 'Знаменитый рок-музыкант. Живая музыка, танцы до утра. Возраст 18+. ЛОТ НА НАПИТОК В ПОДАРОК!',
      date: this.demoDate(1),
      time: '22:00',
      place: 'Клуб O\'Hara',
      address: 'пр. Мангилик Ел, 55',
      lat: 51.1589,
      lng: 71.4552,
      category: 'концерт',
      price: 5000,
      imageUrl: 'https://picsum.photos/400/250?random=1',
      organizerName: 'Astana Hotel',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '37-picnic', eventId: '37', name: 'Место для двоих', description: 'На крыше', price: 7500, capacity: 50, sold: 40, isActive: true }],
    },
  ];

  private userGoingEventIds = new Set<string>(['1', '5', '6', '16']);

  private tickets: Ticket[] = [
    {
      id: 't1',
      eventId: '1',
      eventTitle: '🎸 Концерт Гарика Сукачева',
      eventDate: this.demoDate(1),
      eventPlace: 'Клуб O\'Hara',
      qrCode: 'TUSA-T1-GSVV',
      purchasedAt: '2026-12-02T14:30:00',
      paymentMethod: 'telegram',
      paymentStatus: 'paid',
      quantity: 2,
      totalAmount: 10000,
      isDemo: true,
    },
    {
      id: 't2',
      eventId: '5',
      eventTitle: '🍺 Happy Hour в Brewbar - 50% НА ПИВО!',
      eventDate: this.demoDate(1),
      eventPlace: 'Brewbar Astana',
      qrCode: 'TUSA-T2-HH50',
      purchasedAt: '2026-12-01T16:20:00',
      paymentMethod: 'telegram_provider',
      paymentStatus: 'paid',
      quantity: 1,
      totalAmount: 0,
      isDemo: true,
    },
    {
      id: 't3',
      eventId: '16',
      eventTitle: '🍴 TUSA Street Food Festival',
      eventDate: this.demoDate(12),
      eventPlace: 'Парк Первого Президента',
      qrCode: 'TUSA-T3-FOOD',
      purchasedAt: '2026-11-30T10:15:00',
      paymentMethod: 'telegram',
      paymentStatus: 'paid',
      quantity: 3,
      totalAmount: 0,
      isDemo: true,
    },
  ];

  constructor() {
    if (typeof window === 'undefined') return;
    const savedEvents = window.localStorage.getItem('tusa-events');
    if (savedEvents) {
      try {
        const events = JSON.parse(savedEvents) as EventItem[];
        if (Array.isArray(events)) {
          const demoEvents = events.map((event) => ({ ...event, isDemo: true, ticketSalesEnabled: false }));
          this.events = [...this.events, ...demoEvents.filter((saved) => !this.events.some((event) => event.id === saved.id))];
        }
      } catch {
        window.localStorage.removeItem('tusa-events');
      }
    }
    const saved = window.localStorage.getItem('tusa-tickets');
    if (!saved) return;
    try {
      const tickets = JSON.parse(saved) as Ticket[];
      if (Array.isArray(tickets)) this.tickets = tickets;
    } catch {
      window.localStorage.removeItem('tusa-tickets');
    }
  }

  getEvents(): EventItem[] {
    return [...this.events];
  }

  getEventById(id: string): EventItem | undefined {
    const ev = this.events.find((e) => e.id === id);
    if (!ev) return ev;
    const userGoing = this.userGoingEventIds.has(id);
    return { ...ev, goingCount: userGoing ? 1 : 0, userGoing };
  }

  setGoing(eventId: string): { goingCount: number; userGoing: boolean } {
    if (this.userGoingEventIds.has(eventId)) {
      this.userGoingEventIds.delete(eventId);
      return { goingCount: 0, userGoing: false };
    }
    this.userGoingEventIds.add(eventId);
    return { goingCount: 1, userGoing: true };
  }

  getTickets(): Ticket[] {
    return this.tickets.map((ticket) => ({ ...ticket, isDemo: true }));
  }

  addEvent(event: Omit<EventItem, 'id'>): EventItem {
    const newEvent: EventItem = {
      ...event,
      id: String(this.events.length + 1),
      isDemo: true,
      ticketSalesEnabled: false,
    };
    this.events.push(newEvent);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('tusa-events', JSON.stringify(this.events));
    }
    return newEvent;
  }

  addTicket(ticket: Omit<Ticket, 'id' | 'purchasedAt'>): Ticket {
    const newTicket: Ticket = {
      ...ticket,
      id: 't' + (this.tickets.length + 1),
      purchasedAt: new Date().toISOString(),
      isDemo: true,
    };
    this.tickets.push(newTicket);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('tusa-tickets', JSON.stringify(this.tickets));
    }
    return newTicket;
  }
}
