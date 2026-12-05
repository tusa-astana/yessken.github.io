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

  private categories = ['концерт', 'вечеринка', 'развлечения', 'спорт', 'выставка', 'brunch', 'опера', 'мастер-класс', 'конференция', 'семинар', 'кино', 'театр'];
  private places = [
    { name: 'Khan Shatyr', lat: 51.1694, lng: 71.4699 },
    { name: 'Парк Первого Президента', lat: 51.1611, lng: 71.4718 },
    { name: 'Palace of Culture', lat: 51.1611, lng: 71.4718 },
    { name: 'Circus Astana', lat: 51.1569, lng: 71.4598 },
    { name: 'Expo Center', lat: 51.0968, lng: 71.4201 },
    { name: 'Клуб O\'Hara', lat: 51.1589, lng: 71.4552 },
    { name: 'Brewbar Astana', lat: 51.1650, lng: 71.4680 },
    { name: 'Нұр Астана', lat: 51.1694, lng: 71.4699 },
    { name: 'Triada Mall', lat: 51.1550, lng: 71.4720 },
    { name: 'Арена Марка', lat: 51.1800, lng: 71.5000 },
    { name: 'Concert Hall', lat: 51.1611, lng: 71.4718 },
  ];

  private concertTitles = ['🎸 Рок ночь', '🎤 Хип-хоп батл', '🎹 Джазовая ночь', '🎵 Электро фестиваль', '🎼 Классическая музыка', '🥁 Барабанное шоу', '🎺 Трубный марафон'];
  private partyTitles = ['🎉 Ночь танцев', '🍾 Корпоратив', '🎊 Birthday Bash', '💃 Диско вечер', '🕺 Вечеринка в стиле 80х', '🎭 Маскарад', '✨ Гала-концерт'];
  private sportTitles = ['🏃 Марафон', '⚽ Футбольный матч', '🏀 Баскетбольный турнир', '🎾 Теннисный турнир', '🏊 Плавание', '🚴 Велогонка', '🧗 Скалолазание'];
  private exhibitionTitles = ['🎨 Выставка современного искусства', '📸 Фотовыставка', '🎭 Театральная инсталляция', '🖼️ Галерея', '🗿 Скульптурный парк', '🌈 Арт-фестиваль', '🎪 Инсталляция'];
  private brunchTitles = ['☕ Утренний бранч', '🥐 Французский бранч', '🍳 Бранч с видом', '🥂 Шампанский бранч', '🥞 Блинный бранч', '🍞 Хлебная мастерская', '🧈 Масло и маслины'];
  private masterclassTitles = ['✏️ Рисование', '🎬 Кино-мастерская', '📸 Фотография', '🍳 Кулинария', '💻 Веб-дизайн', '🧵 Вязание', '🪵 Столярное дело'];
  private operaTitles = ['🎭 Травиата', '🎭 Кармен', '🎭 Евгений Онегин', '🎭 Мастер и Маргарита', '🎭 Борис Годунов', '🎭 Черевички'];
  private cinemaMovies = ['🎬 Оппенгеймер', '🎬 Барби', '🎬 Убийство в Восточном экспрессе', '🎬 Дюна 2', '🎬 Гладиатор 2', '🎬 Вулкан', '🎬 Мегамозг', '🎬 Ноэль'];
  private theaterTitles = ['🎭 Щелкунчик', '🎭 Лебединое озеро', '🎭 Ромео и Джульетта', '🎭 Спящая красавица'];
  private conferenceTitles = ['💼 Tech Summit 2026', '💼 Business Forum', '💼 AI Revolution', '💼 Blockchain Future', '💼 Web3 Conference', '💼 Innovation Hub'];
  private seminarTitles = ['📚 Как заработать онлайн', '📚 Навыки лидера', '📚 Психология успеха', '📚 Финансовая грамотность', '📚 Маркетинг 101', '📚 Личностный рост'];
  private entertainmentTitles = ['🎪 Comedy Show', '🎪 Magic Show', '🎪 Stand-up Вечер', '🎪 Импровизация', '🎪 Пантомима', '🎪 Иллюзионист'];
  private descriptions = [
    'Мероприятие для всех возрастов. Приносите друзей!',
    'Незабываемый вечер в компании единомышленников',
    'Идеально для знакомства и веселого времяпровождения',
    'Развлечение гарантировано для всей семьи',
    'Эксклюзивное событие в сердце Астаны',
    'Не пропусти эту потрясающую встречу!',
    'Лучший способ провести выходной',
    'Отличная возможность расширить круг общения',
  ];

  private seededRandom(seed: number): () => number {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6d2b79f5) >>> 0;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  private generateDemoEvents(count: number): EventItem[] {
    // Детерминированный генератор: id события должен вести на одно и то же событие
    // у всех пользователей и между перезагрузками (ссылки из бота, избранное).
    const rng = this.seededRandom(20261205);
    const events: EventItem[] = [];
    for (let i = 1; i <= count; i++) {
      const categoryIdx = Math.floor(rng() * this.categories.length);
      const category = this.categories[categoryIdx];

      let title = '';
      switch (category) {
        case 'концерт': title = this.concertTitles[Math.floor(rng() * this.concertTitles.length)]; break;
        case 'вечеринка': title = this.partyTitles[Math.floor(rng() * this.partyTitles.length)]; break;
        case 'спорт': title = this.sportTitles[Math.floor(rng() * this.sportTitles.length)]; break;
        case 'выставка': title = this.exhibitionTitles[Math.floor(rng() * this.exhibitionTitles.length)]; break;
        case 'brunch': title = this.brunchTitles[Math.floor(rng() * this.brunchTitles.length)]; break;
        case 'мастер-класс': title = this.masterclassTitles[Math.floor(rng() * this.masterclassTitles.length)]; break;
        case 'опера': title = this.operaTitles[Math.floor(rng() * this.operaTitles.length)]; break;
        case 'кино': title = this.cinemaMovies[Math.floor(rng() * this.cinemaMovies.length)]; break;
        case 'театр': title = this.theaterTitles[Math.floor(rng() * this.theaterTitles.length)]; break;
        case 'конференция': title = this.conferenceTitles[Math.floor(rng() * this.conferenceTitles.length)]; break;
        case 'семинар': title = this.seminarTitles[Math.floor(rng() * this.seminarTitles.length)]; break;
        case 'развлечения': title = this.entertainmentTitles[Math.floor(rng() * this.entertainmentTitles.length)]; break;
        default: title = `${category.toUpperCase()} #${i}`;
      }

      const description = this.descriptions[Math.floor(rng() * this.descriptions.length)];
      const daysAhead = Math.floor(rng() * 90);
      const hours = 10 + Math.floor(rng() * 14);
      const minutes = rng() < 0.5 ? 0 : 30;
      const time = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
      const placeObj = this.places[Math.floor(rng() * this.places.length)];
      const place = placeObj.name;
      const baseLat = placeObj.lat;
      const baseLng = placeObj.lng;

      const prices = [0, 2000, 3500, 5000, 7500, 10000, 15000, 20000];
      const price = prices[Math.floor(rng() * prices.length)] || null;

      events.push({
        id: String(i),
        title,
        description,
        date: this.demoDate(daysAhead),
        time,
        place,
        address: `${place}, Астана`,
        lat: baseLat,
        lng: baseLng,
        category,
        price: price || null,
        imageUrl: `https://picsum.photos/400/250?random=${i}`,
        organizerName: `Организатор ${i}`,
        isDemo: true,
        ticketSalesEnabled: false,
      } as EventItem);
    }
    return events;
  }

  private events: EventItem[] = [
    // КОНЦЕРТЫ И ЖИВАЯ МУЗЫКА
    {
      id: 'demo-1',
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
      imageUrl: 'https://picsum.photos/400/250?random=demo-1',
      organizerName: 'Astana Hotel',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '37-picnic', eventId: '37', name: 'Место для двоих', description: 'На крыше', price: 7500, capacity: 50, sold: 40, isActive: true }],
    },
  ];

  private userEvents: EventItem[] = [];
  private userGoingEventIds = new Set<string>(['1', '5', '6', '16']);

  private tickets: Ticket[] = [
    {
      id: 't1',
      eventId: '1',
      eventTitle: '🎸 Концерт Гарика Сукачева',
      eventDate: this.demoDate(1),
      eventPlace: 'Клуб O\'Hara',
      qrCode: 'Astana Party-T1-GSVV',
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
      qrCode: 'Astana Party-T2-HH50',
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
      eventTitle: '🍴 Astana Party Street Food Festival',
      eventDate: this.demoDate(12),
      eventPlace: 'Парк Первого Президента',
      qrCode: 'Astana Party-T3-FOOD',
      purchasedAt: '2026-11-30T10:15:00',
      paymentMethod: 'telegram',
      paymentStatus: 'paid',
      quantity: 3,
      totalAmount: 0,
      isDemo: true,
    },
  ];

  constructor() {
    // Добавляем 500 сгенерированных событий
    const generatedEvents = this.generateDemoEvents(500);
    this.events = [...this.events, ...generatedEvents];

    if (typeof window === 'undefined') return;
    const savedEvents = window.localStorage.getItem('tusa-events');
    if (savedEvents) {
      try {
        const events = JSON.parse(savedEvents) as EventItem[];
        if (Array.isArray(events)) {
          // В старых версиях в хранилище попадали все сгенерированные события и события без id — отбрасываем их.
          const known = new Set(this.events.map((event) => event.id));
          this.userEvents = events
            .filter((saved) => typeof saved?.id === 'string' && saved.id && !known.has(saved.id))
            .map((event) => ({ ...event, isDemo: true, ticketSalesEnabled: false }));
          this.events = [...this.events, ...this.userEvents];
          window.localStorage.setItem('tusa-events', JSON.stringify(this.userEvents));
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
      id: `user-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      isDemo: true,
      ticketSalesEnabled: false,
    };
    this.events.push(newEvent);
    this.userEvents.push(newEvent);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('tusa-events', JSON.stringify(this.userEvents));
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
