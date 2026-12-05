'use strict';

// КОПИЯ tusa-bot/lib.js: деплой функций берёт только папку functions/. Меняя логику, обновляй оба файла.
// Чистая логика бота: форматирование и разбор команд без сетевых вызовов, чтобы её можно было тестировать.

const APP_URL = (process.env.APP_URL || 'https://tusa-7589f.web.app').replace(/\/$/, '');
const PAGE_SIZE = 5;
const DONATE_AMOUNTS = [50, 100, 250, 500];

/** Telegram HTML parse_mode: экранируем всё, что приходит из данных организаторов. */
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** "/events@astana_party_bot arg" -> { command: "/events", args: "arg" }; не-команды -> null. */
function parseCommand(text) {
  if (typeof text !== 'string' || !text.startsWith('/')) return null;
  const [head, ...rest] = text.trim().split(/\s+/);
  const [command] = head.split('@');
  return { command: command.toLowerCase(), args: rest.join(' ') };
}

/** Страница с «page_N» из callback_data; некорректное значение -> 1. */
function parsePage(data, totalPages) {
  const page = Number.parseInt(String(data).split('_')[1], 10);
  if (!Number.isFinite(page) || page < 1) return 1;
  return Math.min(page, Math.max(1, totalPages));
}

function formatDate(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(isoDate ?? ''));
  return match ? `${match[3]}.${match[2]}.${match[1]}` : escapeHtml(isoDate);
}

function appButton(text, path = '') {
  return { text, web_app: { url: APP_URL + path } };
}

function mainMenu() {
  return {
    text:
      '👋 Привет! Это <b>Astana Party</b> — афиша событий и мест Астаны.\n\n' +
      'Смотри события, создавай свои и находи компанию.\n' +
      'Выбери действие:',
    keyboard: {
      inline_keyboard: [
        [appButton('🚀 Открыть приложение'), { text: '📋 События', callback_data: 'page_1' }],
        [appButton('➕ Создать', '/create-event'), { text: '⭐ Поддержать', callback_data: 'donate' }],
        [{ text: '📊 Статистика', callback_data: 'stats' }, { text: '❓ Помощь', callback_data: 'help' }],
      ],
    },
  };
}

function eventsPage(events, requestedPage) {
  if (!events.length) {
    return {
      text: '📋 Афиша пока пуста в боте — все события Астаны смотри в приложении.',
      keyboard: { inline_keyboard: [[appButton('🚀 Открыть афишу', '/events')], [{ text: '🏠 Главное меню', callback_data: 'start' }]] },
    };
  }
  const totalPages = Math.ceil(events.length / PAGE_SIZE);
  const page = Math.min(Math.max(1, requestedPage), totalPages);
  const slice = events.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const lines = slice.map((event) => {
    const when = [formatDate(event.date), event.time ? escapeHtml(event.time) : ''].filter(Boolean).join(' · ');
    return [
      `🎯 <b>${escapeHtml(event.title)}</b>`,
      when && `📅 ${when}`,
      event.place && `📍 ${escapeHtml(event.place)}`,
      event.category && `🏷️ ${escapeHtml(event.category)}`,
    ].filter(Boolean).join('\n');
  });

  const nav = [];
  if (page > 1) nav.push({ text: '◀️ Назад', callback_data: `page_${page - 1}` });
  nav.push({ text: `${page}/${totalPages}`, callback_data: 'noop' });
  if (page < totalPages) nav.push({ text: 'Вперёд ▶️', callback_data: `page_${page + 1}` });

  return {
    text: `📋 <b>События</b> (страница ${page}/${totalPages})\n\n${lines.join('\n\n')}`,
    keyboard: { inline_keyboard: [nav, [{ text: '🏠 Главное меню', callback_data: 'start' }, appButton('🚀 Открыть все', '/events')]] },
  };
}

function statsMessage(eventCount) {
  const lines = ['📊 <b>Astana Party</b>'];
  if (Number.isFinite(eventCount)) lines.push(`🎉 Событий в афише бота: ${eventCount}`);
  else lines.push('Статистика временно недоступна.');
  return { text: lines.join('\n\n'), keyboard: { inline_keyboard: [[{ text: '🏠 Главное меню', callback_data: 'start' }]] } };
}

function helpMessage() {
  return {
    text:
      '❓ <b>Справка Astana Party</b>\n\n' +
      '/start — главное меню\n' +
      '/events — список событий\n' +
      '/create — создать событие\n' +
      '/organizer — панель организатора\n' +
      '/stats — статистика\n' +
      '/donate — поддержать проект звёздами ⭐\n\n' +
      'Есть вопросы? Пиши @yessken',
    keyboard: { inline_keyboard: [[{ text: '🏠 Главное меню', callback_data: 'start' }]] },
  };
}

function donateMessage() {
  return {
    text: '⭐ <b>Поддержать Astana Party</b>\n\nВыбери сумму в Telegram Stars — спасибо, что помогаешь проекту!',
    keyboard: {
      inline_keyboard: [
        DONATE_AMOUNTS.map((amount) => ({ text: `${amount} ⭐`, callback_data: `donate_${amount}` })),
        [{ text: '🏠 Главное меню', callback_data: 'start' }],
      ],
    },
  };
}

/** callback_data "donate_250" -> 250; суммы вне списка отклоняются. */
function parseDonation(data) {
  const amount = Number.parseInt(String(data).split('_')[1], 10);
  return DONATE_AMOUNTS.includes(amount) ? amount : null;
}

/** Нормализует записи из Firebase RTDB: отбрасывает мусор и прошедшие события, сортирует по дате. */
function normalizeEvents(raw, today = new Date().toISOString().slice(0, 10)) {
  if (!raw || typeof raw !== 'object') return [];
  return Object.values(raw)
    .filter((event) => event && typeof event.title === 'string' && event.title.trim() && !event.isDemo)
    .filter((event) => !event.date || String(event.date) >= today)
    .sort((a, b) => `${a.date ?? ''} ${a.time ?? ''}`.localeCompare(`${b.date ?? ''} ${b.time ?? ''}`));
}

module.exports = {
  APP_URL, PAGE_SIZE, DONATE_AMOUNTS,
  escapeHtml, parseCommand, parsePage, formatDate,
  mainMenu, eventsPage, statsMessage, helpMessage, donateMessage, parseDonation, normalizeEvents,
};
