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
      imageUrl: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'O\'Hara Music Events',
      isDemo: true,
      isHot: true,
      ticketCategories: [
        { id: '1-standard', eventId: '1', name: 'Стандарт', description: 'Основной зал', price: 5000, capacity: 400, sold: 156, isActive: true },
        { id: '1-vip', eventId: '1', name: 'VIP', description: 'Лучший вид + приоритет', price: 10000, capacity: 50, sold: 28, isActive: true },
      ],
    },
    {
      id: '2',
      title: '🎵 Джаз под звёздами в парке',
      description: 'Открытая площадка, живой джаз-бэнд, свежие коктейли, закуски. Бесплатно!',
      date: this.demoDate(3),
      time: '20:00',
      place: 'Парк Первого Президента',
      address: 'пр. Республики, Астана',
      lat: 51.1252,
      lng: 71.4305,
      category: 'концерт',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Astana Jazz Society',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '2-entry', eventId: '2', name: 'Вход', description: 'Свободная регистрация', price: 0, capacity: 800, sold: 220, isActive: true }],
    },
    {
      id: '3',
      title: '🔥 Техно-вечеринка с DJ из Москвы',
      description: 'DJ-сет, два этажа, лаунж и танцпол. Премьера нового трека TONIGHT!',
      date: this.demoDate(2),
      time: '23:00',
      place: 'Лофт Shodka',
      address: 'ул. Сыганак, 12',
      lat: 51.1694,
      lng: 71.4494,
      category: 'вечеринка',
      price: 6000,
      imageUrl: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Shodka Club',
      isDemo: true,
      isHot: true,
      ticketCategories: [
        { id: '3-dance', eventId: '3', name: 'Танцпол', description: 'Основная зона', price: 6000, capacity: 350, sold: 173, isActive: true },
        { id: '3-vip', eventId: '3', name: 'VIP Booth', description: 'Приватная зона с видом', price: 15000, capacity: 25, sold: 15, isActive: true },
      ],
    },
    {
      id: '4',
      title: '😂 Stand-up вечер с топовыми комиками',
      description: 'Лучшие стендап комики Казахстана. Смех до слёз 2+ часа. 18+',
      date: this.demoDate(4),
      time: '19:00',
      place: 'Театр Жастар',
      address: 'ул. Есенберлина, 10',
      lat: 51.1489,
      lng: 71.4369,
      category: 'развлечения',
      price: 3500,
      imageUrl: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Astana Comedy Club',
      isDemo: true,
      ticketCategories: [{ id: '4-standard', eventId: '4', name: 'Место', description: 'В основном зале', price: 3500, capacity: 250, sold: 95, isActive: true }],
    },

    // НОЧНЫЕ КЛУБЫ И БАРЫ
    {
      id: '5',
      title: '🍺 Happy Hour в Brewbar - 50% НА ПИВО!',
      description: 'Пятница с 18:00-20:00: все пиво -50%, закуски в подарок. Крафтовое пиво, дружная публика.',
      date: this.demoDate(1),
      time: '18:00',
      place: 'Brewbar Astana',
      address: 'ул. Розыбакиева, 247',
      lat: 51.1623,
      lng: 71.4699,
      category: 'бар',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1608270861620-7c5f0d5a3c2e?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Brewbar',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '5-entry', eventId: '5', name: 'Happy Hour', description: 'Регистрация на скидку', price: 0, capacity: 500, sold: 0, isActive: true }],
    },
    {
      id: '6',
      title: '🍷 Винный вторник в Pinta - СКИДКА НА ВИНО!',
      description: 'Каждый вторник: все вина -40%, сыр и закуски бесплатно. Дегустация, сомелье на месте.',
      date: this.demoDate(5),
      time: '19:00',
      place: 'Pinta Bar & Restaurant',
      address: 'пр. Мангилик Ел, 10',
      lat: 51.1552,
      lng: 71.4618,
      category: 'бар',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1608270861620-7c5f0d5a3c2e?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Pinta',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '6-wine', eventId: '6', name: 'Винный вечер', description: 'Место на винотеку', price: 0, capacity: 300, sold: 0, isActive: true }],
    },
    {
      id: '7',
      title: '🍔 Стейк-ночь в Chops House',
      description: 'Четверг: все стейки -30%, бесплатно напиток к блюду. Австралийское мясо премиум класса.',
      date: this.demoDate(3),
      time: '18:30',
      place: 'Chops House Astana',
      address: 'ул. Нурлы, 2',
      lat: 51.1706,
      lng: 71.4487,
      category: 'ресторан',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561166?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Chops House',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '7-steak', eventId: '7', name: 'Стейк', description: 'Забронировать место', price: 0, capacity: 400, sold: 0, isActive: true }],
    },
    {
      id: '8',
      title: '🍜 Суши-вечер в Wardian - ДОСТАВКА БЕСПЛАТНО!',
      description: 'Среда: наборы суши -35%, каждый 3-й ролл в подарок. Свежая рыба, быстрая доставка.',
      date: this.demoDate(6),
      time: '17:00',
      place: 'Wardian Restaurant',
      address: 'ул. Кенесары, 95',
      lat: 51.1612,
      lng: 71.4598,
      category: 'ресторан',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Wardian',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '8-sushi', eventId: '8', name: 'Суши-сет', description: 'Заказ на доставку', price: 0, capacity: 500, sold: 0, isActive: true }],
    },
    {
      id: '9',
      title: '🧆 Фалафель-фестиваль в Le Chef',
      description: 'Арабская ночь: все блюда ближневосточной кухни -40%, музыка, танцы.',
      date: this.demoDate(7),
      time: '19:00',
      place: 'Le Chef Restaurant',
      address: 'пр. Республики, 50',
      lat: 51.1340,
      lng: 71.4280,
      category: 'ресторан',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1515521064527-9b9edd16601f?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Le Chef',
      isDemo: true,
      ticketCategories: [{ id: '9-arab', eventId: '9', name: 'Арабская ночь', description: 'Место в ресторане', price: 0, capacity: 350, sold: 0, isActive: true }],
    },
    {
      id: '10',
      title: '🍕 Пицца-пятница в Nusr-Et',
      description: 'Пятница вечером: все пиццы -50%, свежий морепродукт, живая музыка, веселье!',
      date: this.demoDate(1),
      time: '18:00',
      place: 'Nusr-Et Steakhouse',
      address: 'пр. Мангилик Ел, 85',
      lat: 51.1623,
      lng: 71.4712,
      category: 'ресторан',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Nusr-Et',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '10-pizza', eventId: '10', name: 'Пицца', description: 'Забронировать место', price: 0, capacity: 500, sold: 0, isActive: true }],
    },

    // КОРПОРАТИВНЫЕ И БОЛЬШИЕ СОБЫТИЯ
    {
      id: '11',
      title: '💼 Корпоративная вечеринка Astana IT Week',
      description: 'Встреча всех IT компаний. Нетворкинг, коктейли, развлечения. Только по приглашениям + +1',
      date: this.demoDate(8),
      time: '19:00',
      place: 'Hana Event Space',
      address: 'ул. Мангилик Ел, 55',
      lat: 51.1623,
      lng: 71.4712,
      category: 'корпоратив',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1519671482677-504be0ffec60?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Astana IT Community',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '11-corp', eventId: '11', name: 'Вход', description: 'По приглашению', price: 0, capacity: 600, sold: 0, isActive: true }],
    },
    {
      id: '12',
      title: '🏢 Летний корпоратив в Hana Event Space',
      description: 'Веселая корпоративка с боулингом, бильярдом, казино, конкурсами. До утра!',
      date: this.demoDate(10),
      time: '18:00',
      place: 'Hana Event Space',
      address: 'ул. Мангилик Ел, 55',
      lat: 51.1623,
      lng: 71.4712,
      category: 'корпоратив',
      price: 2500,
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178f50002cce?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Hana Events',
      isDemo: true,
      ticketCategories: [{ id: '12-corp', eventId: '12', name: 'Корпоратив', description: 'Место в группе', price: 2500, capacity: 800, sold: 150, isActive: true }],
    },

    // КЛУБНЫЕ ВЕЧЕРИНКИ
    {
      id: '13',
      title: '💃 Ladies Night в Astana Club - Девочкам до -60%!',
      description: 'Четверг ночью: все девушки пьют со скидкой 60%, парни проходят со скидкой 20%. DJ до утра!',
      date: this.demoDate(3),
      time: '22:00',
      place: 'Astana Club',
      address: 'ул. Кенесары, 40',
      lat: 51.1605,
      lng: 71.4704,
      category: 'клуб',
      price: 2000,
      imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Astana Club',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '13-ladies', eventId: '13', name: 'Ladies Night', description: 'Вход для девушек/парней', price: 2000, capacity: 400, sold: 120, isActive: true }],
    },
    {
      id: '14',
      title: '🎉 90\'s Party in Loft Club',
      description: 'Вечеринка в стиле 90-х! Костюмы, музыка, танцы. Лучший костюм - приз 50,000 тенге!',
      date: this.demoDate(9),
      time: '21:00',
      place: 'Loft Club Astana',
      address: 'ул. Розыбакиева, 247',
      lat: 51.1623,
      lng: 71.4699,
      category: 'вечеринка',
      price: 4500,
      imageUrl: 'https://images.unsplash.com/photo-1491684747172-be9fbb7cad56?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Loft Club',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '14-90s', eventId: '14', name: '90\'s Party', description: 'Вход + приз за костюм', price: 4500, capacity: 300, sold: 89, isActive: true }],
    },
    {
      id: '15',
      title: '🌍 International Party Night',
      description: 'Встреча экспатов! Музыка разных стран, люди со всего мира, нетворкинг, веселье!',
      date: this.demoDate(11),
      time: '20:00',
      place: 'The Steppe Club',
      address: 'пр. Мангилик Ел, 85',
      lat: 51.1623,
      lng: 71.4712,
      category: 'клуб',
      price: 3000,
      imageUrl: 'https://images.unsplash.com/photo-1428541174716-37d9b06b5b92?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'The Steppe',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '15-intl', eventId: '15', name: 'Party', description: 'Вход + 1 напиток', price: 3000, capacity: 500, sold: 200, isActive: true }],
    },

    // ФЕСТИВАЛИ И УЛИЧНЫЕ СОБЫТИЯ
    {
      id: '16',
      title: '🍴 TUSA Street Food Festival - Еда из 20+ стран!',
      description: 'Локальные шефы, уличная еда, музыка, мастер-классы, фотозона. Бесплатно!',
      date: this.demoDate(12),
      time: '12:00',
      place: 'Парк Первого Президента',
      address: 'пр. Республики',
      lat: 51.1252,
      lng: 71.4305,
      category: 'фестиваль',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561166?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'City Makers',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '16-food', eventId: '16', name: 'Вход', description: 'Свободный доступ', price: 0, capacity: 2000, sold: 300, isActive: true }],
    },
    {
      id: '17',
      title: '🎨 Летний Арт-фестиваль на Нурлы',
      description: 'Инсталляции, картины, скульптуры, стрит-арт, мастер-классы, живые выступления.',
      date: this.demoDate(14),
      time: '10:00',
      place: 'Набережная Нурлы',
      address: 'пр. Нурлы',
      lat: 51.1706,
      lng: 71.4487,
      category: 'фестиваль',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1536484405120-d79b2cc83ae1?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Astana Art Foundation',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '17-art', eventId: '17', name: 'Вход', description: 'Бесплатный вход', price: 0, capacity: 3000, sold: 400, isActive: true }],
    },
    {
      id: '18',
      title: '🎵 Musik Fest 2026 - 50+ артистов!',
      description: 'Самый большой музыкальный фестиваль года! 3 сцены, кэмпинг, пляж, веселье до утра!',
      date: this.demoDate(20),
      time: '11:00',
      place: 'Акустический парк',
      address: 'за городом',
      lat: 51.0900,
      lng: 71.4600,
      category: 'фестиваль',
      price: 15000,
      imageUrl: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Musik Fest Org',
      isDemo: true,
      isHot: true,
      ticketCategories: [
        { id: '18-day', eventId: '18', name: 'День', description: '1 день', price: 8000, capacity: 5000, sold: 2000, isActive: true },
        { id: '18-3day', eventId: '18', name: '3 дня', description: 'Весь фестиваль', price: 15000, capacity: 3000, sold: 1500, isActive: true },
      ],
    },

    // ТЕАТР И КУЛЬТУРА
    {
      id: '19',
      title: '🎭 Нур Астана Опера: Лебединое озеро',
      description: 'Классический балет. Государственный академический театр оперы и балета им. Абая.',
      date: this.demoDate(5),
      time: '18:00',
      place: 'Театр оперы и балета им. Абая',
      address: 'площадь Абая',
      lat: 51.1285,
      lng: 71.4384,
      category: 'театр',
      price: 8000,
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Театр оперы и балета',
      isDemo: true,
      ticketCategories: [
        { id: '19-party', eventId: '19', name: 'Партер', description: 'Лучший вид', price: 8000, capacity: 1000, sold: 200, isActive: true },
        { id: '19-lounge', eventId: '19', name: 'Ложа', description: 'Премиум', price: 15000, capacity: 100, sold: 30, isActive: true },
      ],
    },
    {
      id: '20',
      title: '🎪 Цирк на Байтерек - Акробаты и клоуны!',
      description: 'Семейное представление с международными артистами. Веселье для всех возрастов!',
      date: this.demoDate(13),
      time: '15:00',
      place: 'Цирк Астаны (Байтерек)',
      address: 'Байтерек',
      lat: 51.1605,
      lng: 71.4293,
      category: 'развлечения',
      price: 3500,
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Цирк Астаны',
      isDemo: true,
      ticketCategories: [
        { id: '20-child', eventId: '20', name: 'Ребёнок', description: 'До 12 лет', price: 2000, capacity: 500, sold: 150, isActive: true },
        { id: '20-adult', eventId: '20', name: 'Взрослый', description: '12+', price: 3500, capacity: 500, sold: 200, isActive: true },
      ],
    },

    // СПОРТ И АКТИВНОСТИ
    {
      id: '21',
      title: '⚽ Футбол: Астана vs Актобе - ФИНАЛ!',
      description: 'Чемпионат Казахстана. Финальный матч! Поддержи свою команду!',
      date: this.demoDate(6),
      time: '19:00',
      place: 'Стадион Астана Арена',
      address: 'ул. Имама Аль-Бухари, 1',
      lat: 51.0900,
      lng: 71.5100,
      category: 'спорт',
      price: 2000,
      imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'КПЛ Казахстана',
      isDemo: true,
      isHot: true,
      ticketCategories: [
        { id: '21-regular', eventId: '21', name: 'Обычное место', description: 'Трибуна', price: 2000, capacity: 20000, sold: 5000, isActive: true },
        { id: '21-vip', eventId: '21', name: 'VIP', description: 'Премиум зона', price: 10000, capacity: 500, sold: 200, isActive: true },
      ],
    },
    {
      id: '22',
      title: '🏀 Баскетбол: Мастер-класс легендарного игрока',
      description: 'Встреча с международным звездой баскетбола. Автограф, фото, игра!',
      date: this.demoDate(9),
      time: '18:00',
      place: 'Дворец культуры и спорта',
      address: 'ул. Мангилик Ел',
      lat: 51.1623,
      lng: 71.4712,
      category: 'спорт',
      price: 5000,
      imageUrl: 'https://images.unsplash.com/photo-1546519638-68711109d298?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Basketball Astana',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '22-bb', eventId: '22', name: 'Место', description: 'В зале', price: 5000, capacity: 3000, sold: 1200, isActive: true }],
    },
    {
      id: '23',
      title: '🏃‍♂️ Marathon Astana 2026 - РОН!',
      description: 'Забег на 42км, 21км, 10км. Регистрация открыта! Начало в 7:00 утра.',
      date: this.demoDate(15),
      time: '07:00',
      place: 'Стадион Астана Арена',
      address: 'ул. Имама Аль-Бухари',
      lat: 51.0900,
      lng: 71.5100,
      category: 'спорт',
      price: 3000,
      imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Marathon Astana',
      isDemo: true,
      isHot: true,
      ticketCategories: [
        { id: '23-10km', eventId: '23', name: '10 км', description: 'Любителям', price: 2000, capacity: 2000, sold: 500, isActive: true },
        { id: '23-42km', eventId: '23', name: '42 км', description: 'Профессионалам', price: 5000, capacity: 500, sold: 200, isActive: true },
      ],
    },

    // МАСТЕР-КЛАССЫ И ОБУЧЕНИЕ
    {
      id: '24',
      title: '👨‍🍳 Мастер-класс: Суши от японского шефа',
      description: 'Научись готовить суши как в Японии. 3 часа + готовые блюда на ужин!',
      date: this.demoDate(7),
      time: '17:00',
      place: 'Wardian Kitchen',
      address: 'ул. Кенесары, 95',
      lat: 51.1612,
      lng: 71.4598,
      category: 'мастер-класс',
      price: 8000,
      imageUrl: 'https://images.unsplash.com/photo-1507198371326-6c1687e78bae?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Wardian Academy',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '24-sushi', eventId: '24', name: 'Класс', description: 'Место в группе (макс 10 чел)', price: 8000, capacity: 10, sold: 8, isActive: true }],
    },
    {
      id: '25',
      title: '🎨 Арт-мастер-класс: Граффити и стрит-арт',
      description: 'Научись рисовать на улице как профессионал! Все материалы включены.',
      date: this.demoDate(10),
      time: '14:00',
      place: 'Арт-парк Нурлы',
      address: 'пр. Нурлы',
      lat: 51.1706,
      lng: 71.4487,
      category: 'мастер-класс',
      price: 5000,
      imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800e?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Street Art Academy',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '25-art', eventId: '25', name: 'Мастер-класс', description: 'На улице', price: 5000, capacity: 20, sold: 15, isActive: true }],
    },
    {
      id: '26',
      title: '💃 Танцы: Уроки bachata и salsa',
      description: 'Научись танцевать под латинскую музыку! Для начинающих и опытных.',
      date: this.demoDate(8),
      time: '19:00',
      place: 'Dance Studio Rhythm',
      address: 'ул. Розыбакиева, 247',
      lat: 51.1623,
      lng: 71.4699,
      category: 'мастер-класс',
      price: 3500,
      imageUrl: 'https://images.unsplash.com/photo-1540407065855-0a3d4cfde61e?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Rhythm Dance Studio',
      isDemo: true,
      ticketCategories: [{ id: '26-dance', eventId: '26', name: 'Урок', description: '1.5 часа', price: 3500, capacity: 25, sold: 18, isActive: true }],
    },

    // ВЫСТАВКИ И КУЛЬТУРНЫЕ СОБЫТИЯ
    {
      id: '27',
      title: '🖼️ Выставка: Казахстан глазами фотографов',
      description: 'Лучшие фотографии казахских пейзажей. Открытие, встреча с авторами.',
      date: this.demoDate(11),
      time: '16:00',
      place: 'Музей современного искусства',
      address: 'пр. Республики, 52',
      lat: 51.1340,
      lng: 71.4280,
      category: 'выставка',
      price: 2500,
      imageUrl: 'https://images.unsplash.com/photo-1536337220904-5f1ffb1ce50b?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Modern Art Museum',
      isDemo: true,
      ticketCategories: [{ id: '27-photo', eventId: '27', name: 'Билет', description: 'Вход + каталог', price: 2500, capacity: 500, sold: 100, isActive: true }],
    },
    {
      id: '28',
      title: '📚 Литературный фестиваль - Встреча писателей',
      description: 'Встреча с казахскими и зарубежными авторами. Лекции, дискуссии, подписание книг!',
      date: this.demoDate(13),
      time: '10:00',
      place: 'Национальная библиотека',
      address: 'пр. Республики, 100',
      lat: 51.1301,
      lng: 71.4320,
      category: 'выставка',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1507842217343-583f20270319?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Book Lovers Club',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '28-books', eventId: '28', name: 'Вход', description: 'Свободно', price: 0, capacity: 1000, sold: 200, isActive: true }],
    },

    // BRUNCH И ЗАВТРАКИ
    {
      id: '29',
      title: '🥐 Sunday Brunch в O\'Hara - С ШАМПАНСКИМ!',
      description: 'Воскресенье с 12-16: бесплатное шампанское, завтрак «шведский стол», живая музыка.',
      date: this.demoDate(2),
      time: '12:00',
      place: 'O\'Hara Cafe & Bar',
      address: 'пр. Мангилик Ел, 55',
      lat: 51.1589,
      lng: 71.4552,
      category: 'брunch',
      price: 4500,
      imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'O\'Hara Brunch Club',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '29-brunch', eventId: '29', name: 'Brunch Pass', description: 'Еда + напитки', price: 4500, capacity: 200, sold: 95, isActive: true }],
    },
    {
      id: '30',
      title: '☕ Завтрак с диджеем в Brewbar',
      description: 'Суббота с 10:00: кофе, круассаны, электронная музыка. Идеально для пробуждения!',
      date: this.demoDate(1),
      time: '10:00',
      place: 'Brewbar Astana',
      address: 'ул. Розыбакиева, 247',
      lat: 51.1623,
      lng: 71.4699,
      category: 'брunch',
      price: 2500,
      imageUrl: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Brewbar',
      isDemo: true,
      ticketCategories: [{ id: '30-bfast', eventId: '30', name: 'Breakfast', description: 'Еда + 1 напиток', price: 2500, capacity: 150, sold: 70, isActive: true }],
    },

    // РОЖДЕНИЯ И ПРАЗДНИКИ (PUBLIC)
    {
      id: '31',
      title: '🎂 День рождения в Nusr-Et - ТОРТ В ПОДАРОК!',
      description: 'Забронируй место на день рождения - получи торт и шампанское в подарок!',
      date: this.demoDate(4),
      time: '19:00',
      place: 'Nusr-Et Steakhouse',
      address: 'пр. Мангилик Ел, 85',
      lat: 51.1623,
      lng: 71.4712,
      category: 'праздник',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1558636508-e0db3814a69b?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Nusr-Et',
      isDemo: true,
      ticketCategories: [{ id: '31-bday', eventId: '31', name: 'Забронировать', description: 'Дата и время', price: 0, capacity: 500, sold: 0, isActive: true }],
    },

    // КОРПОРАТИВНЫЕ СКИДКИ
    {
      id: '32',
      title: '💼 Corporate Party в Loft Club - Для компаний!',
      description: 'Вечеринка для вашей компании. Мин 20 чел - скидка 30%. DJ, танцпол, VIP зона.',
      date: this.demoDate(12),
      time: '20:00',
      place: 'Loft Club Astana',
      address: 'ул. Розыбакиева, 247',
      lat: 51.1623,
      lng: 71.4699,
      category: 'корпоратив',
      price: 3500,
      imageUrl: 'https://images.unsplash.com/photo-1519671482677-504be0ffec60?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Loft Club',
      isDemo: true,
      ticketCategories: [{ id: '32-corp', eventId: '32', name: 'Место', description: 'При группе от 20', price: 3500, capacity: 1000, sold: 300, isActive: true }],
    },

    // CASINO & POKER
    {
      id: '33',
      title: '🎰 Poker Tournament в Hana Space - ВЫИГРЫШ 500K!',
      description: 'Турнир по покеру. Призовой фонд 500,000 тенге! 18+ с документом.',
      date: this.demoDate(8),
      time: '19:00',
      place: 'Hana Event Space',
      address: 'ул. Мангилик Ел, 55',
      lat: 51.1623,
      lng: 71.4712,
      category: 'развлечения',
      price: 10000,
      imageUrl: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Hana Events',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '33-poker', eventId: '33', name: 'Регистрация', description: 'Участие в турнире', price: 10000, capacity: 50, sold: 32, isActive: true }],
    },

    // КОНКУРСЫ И КРАОКЕ
    {
      id: '34',
      title: '🎤 Karaoke Championship - Вокальный конкурс!',
      description: 'Пой и выигрывай! Призы каждому, главный приз - 100K тенге + запись альбома.',
      date: this.demoDate(10),
      time: '21:00',
      place: 'Pinta Karaoke',
      address: 'пр. Мангилик Ел, 10',
      lat: 51.1552,
      lng: 71.4618,
      category: 'развлечения',
      price: 2000,
      imageUrl: 'https://images.unsplash.com/photo-1479810841695-cc5afd169732?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Pinta Karaoke',
      isDemo: true,
      isHot: true,
      ticketCategories: [{ id: '34-karaoke', eventId: '34', name: 'Участие', description: 'На сцене', price: 2000, capacity: 100, sold: 45, isActive: true }],
    },

    // КИНОНОЧИ
    {
      id: '35',
      title: '🎬 Кино-ночь: Премьера нового блокбастера',
      description: 'Первый показ! Прямая трансляция красной дорожки перед фильмом. Попкорн и напиток в подарок!',
      date: this.demoDate(6),
      time: '19:00',
      place: 'Cinemaxx Premier',
      address: 'ТЦ Nurly Bulvar',
      lat: 51.1706,
      lng: 71.4487,
      category: 'кино',
      price: 3000,
      imageUrl: 'https://images.unsplash.com/photo-1489599849228-ed4dc59b2e9b?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Cinemaxx',
      isDemo: true,
      ticketCategories: [{ id: '35-cinema', eventId: '35', name: 'Билет', description: 'На премьеру', price: 3000, capacity: 400, sold: 320, isActive: true }],
    },

    // ВОЛОНТЁР И СОЦПРОЕКТЫ
    {
      id: '36',
      title: '♻️ Eco Day - Уборка парка и посадка деревьев',
      description: 'Волонтёрский день! Помоги окружающей среде. После уборки - пикник и развлечения!',
      date: this.demoDate(9),
      time: '09:00',
      place: 'Парк Конституции',
      address: 'пр. Республики',
      lat: 51.1252,
      lng: 71.4305,
      category: 'развлечения',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1559027615-cd2628902d4a?auto=format&fit=crop&w=1200&q=85',
      organizerName: 'Green Astana',
      isDemo: true,
      ticketCategories: [{ id: '36-eco', eventId: '36', name: 'Регистрация', description: 'Участие волонтёра', price: 0, capacity: 500, sold: 180, isActive: true }],
    },

    // НОВОЕ СОБЫТИЕ КАЖДЫЙ ДЕНЬ
    {
      id: '37',
      title: '🌙 Moonlight Picnic на крыше - звёзды и тишина',
      description: 'Пикник на крыше отеля с видом на весь город. Звёзды, вино, сыр, романтика!',
      date: this.demoDate(11),
      time: '20:00',
      place: 'Rooftop Astana Hotel',
      address: 'пр. Мангилик Ел, 85',
      lat: 51.1623,
      lng: 71.4712,
      category: 'развлечения',
      price: 7500,
      imageUrl: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=1200&q=85',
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
