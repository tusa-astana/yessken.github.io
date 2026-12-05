const functions = require('firebase-functions');
const admin = require('firebase-admin');
const axios = require('axios');

admin.initializeApp();

const TELEGRAM_TOKEN = process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN';
const TELEGRAM_API = `https://api.telegram.org/bot${TELEGRAM_TOKEN}`;
const APP_URL = 'https://tusa-7589f.web.app';

// Mock events data (в будущем заменить на Firebase Realtime DB)
const mockEvents = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  title: `Событие ${i + 1}`,
  date: new Date(Date.now() + i * 86400000).toLocaleDateString('ru-RU'),
  time: `${19 + (i % 5)}:00`,
  location: `Место ${i + 1}`,
  attendees: Math.floor(Math.random() * 100) + 10,
  category: ['концерт', 'вечеринка', 'спорт', 'выставка', 'мастер-класс'][i % 5]
}));

// Telegram webhook handler
exports.telegramWebhook = functions.https.onRequest(async (req, res) => {
  try {
    const { message, callback_query } = req.body;

    if (message) {
      await handleMessage(message);
    } else if (callback_query) {
      await handleCallback(callback_query);
    }

    res.status(200).send('OK');
  } catch (error) {
    console.error('Error:', error);
    res.status(500).send(error.message);
  }
});

async function handleMessage(message) {
  const chatId = message.chat.id;
  const text = message.text;

  if (text === '/start') {
    await sendStartMenu(chatId);
  } else if (text === '/events') {
    await sendEventsList(chatId, 1);
  } else if (text === '/create') {
    await sendMessage(chatId, '📝 Переходи в панель создания событий:\n' + APP_URL + '/organizer/auth');
  } else if (text === '/organizer') {
    await sendMessage(chatId, '🎯 Панель организатора:\n' + APP_URL + '/organizer/dashboard');
  } else if (text === '/stats') {
    await sendStats(chatId);
  } else if (text === '/donate') {
    await sendMessage(chatId, '❤️ Поддержи разработку:\nhttps://ko-fi.com/yessken');
  } else if (text === '/help') {
    await sendHelp(chatId);
  }
}

async function handleCallback(query) {
  const chatId = query.message.chat.id;
  const data = query.data;

  if (data.startsWith('page_')) {
    const page = parseInt(data.split('_')[1]);
    await editEventsList(chatId, query.message.message_id, page);
  } else if (data === 'open_app') {
    await answerCallback(query.id, '🚀 Открываю приложение...');
  }

  await answerCallback(query.id, '');
}

async function sendStartMenu(chatId) {
  const keyboard = {
    inline_keyboard: [
      [
        { text: '🚀 Открыть приложение', url: APP_URL },
        { text: '📋 События', callback_data: 'page_1' }
      ],
      [
        { text: '➕ Создать событие', url: APP_URL + '/organizer/auth' },
        { text: '⭐ Поддержать', url: 'https://ko-fi.com/yessken' }
      ],
      [
        { text: '📊 Статистика', callback_data: 'stats' },
        { text: '❓ Помощь', callback_data: 'help' }
      ]
    ]
  };

  await sendMessageWithKeyboard(
    chatId,
    '👋 Привет! Это TUSA — афиша событий и мест Астаны!\n\n' +
    '✨ Смотри события, создавай свои, общайся с друзьями!\n' +
    '🎉 Выбери действие:',
    keyboard
  );
}

async function sendEventsList(chatId, page) {
  const pageSize = 5;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const pageEvents = mockEvents.slice(start, end);
  const totalPages = Math.ceil(mockEvents.length / pageSize);

  let text = `📋 События (страница ${page}/${totalPages})\n\n`;
  pageEvents.forEach(event => {
    text += `🎯 <b>${event.title}</b>\n`;
    text += `📅 ${event.date} ⏰ ${event.time}\n`;
    text += `📍 ${event.location}\n`;
    text += `👥 ${event.attendees} человек\n`;
    text += `🏷️ ${event.category}\n\n`;
  });

  const keyboard = {
    inline_keyboard: []
  };

  // Pagination buttons
  const navButtons = [];
  if (page > 1) navButtons.push({ text: '◀️ Назад', callback_data: `page_${page - 1}` });
  navButtons.push({ text: `${page}/${totalPages}`, callback_data: 'noop' });
  if (page < totalPages) navButtons.push({ text: 'Вперед ▶️', callback_data: `page_${page + 1}` });

  if (navButtons.length > 0) {
    keyboard.inline_keyboard.push(navButtons);
  }

  keyboard.inline_keyboard.push([
    { text: '🏠 Главное меню', callback_data: 'start' },
    { text: '🚀 Открыть все', url: APP_URL + '/events' }
  ]);

  await sendMessageWithKeyboard(chatId, text, keyboard, 'HTML');
}

async function editEventsList(chatId, messageId, page) {
  const pageSize = 5;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const pageEvents = mockEvents.slice(start, end);
  const totalPages = Math.ceil(mockEvents.length / pageSize);

  let text = `📋 События (страница ${page}/${totalPages})\n\n`;
  pageEvents.forEach(event => {
    text += `🎯 <b>${event.title}</b>\n`;
    text += `📅 ${event.date} ⏰ ${event.time}\n`;
    text += `📍 ${event.location}\n`;
    text += `👥 ${event.attendees} человек\n`;
    text += `🏷️ ${event.category}\n\n`;
  });

  const keyboard = {
    inline_keyboard: []
  };

  const navButtons = [];
  if (page > 1) navButtons.push({ text: '◀️ Назад', callback_data: `page_${page - 1}` });
  navButtons.push({ text: `${page}/${totalPages}`, callback_data: 'noop' });
  if (page < totalPages) navButtons.push({ text: 'Вперед ▶️', callback_data: `page_${page + 1}` });

  if (navButtons.length > 0) {
    keyboard.inline_keyboard.push(navButtons);
  }

  keyboard.inline_keyboard.push([
    { text: '🏠 Главное меню', callback_data: 'start' },
    { text: '🚀 Открыть все', url: APP_URL + '/events' }
  ]);

  await editMessage(chatId, messageId, text, keyboard, 'HTML');
}

async function sendStats(chatId) {
  const stats = `📊 Статистика TUSA:\n\n` +
    `👥 Пользователей: ${Math.random() * 1000 | 0}\n` +
    `🎉 Событий: ${mockEvents.length}\n` +
    `💬 Сообщений: ${Math.random() * 10000 | 0}\n` +
    `⭐ Рейтинг: 4.8/5\n\n` +
    `Присоединяйся к нам! 🚀`;

  const keyboard = {
    inline_keyboard: [
      [{ text: '🏠 Главное меню', callback_data: 'start' }]
    ]
  };

  await sendMessageWithKeyboard(chatId, stats, keyboard);
}

async function sendHelp(chatId) {
  const help = `❓ Справка TUSA\n\n` +
    `/start - Главное меню\n` +
    `/events - Список событий\n` +
    `/create - Создать событие\n` +
    `/organizer - Панель организатора\n` +
    `/stats - Статистика\n` +
    `/donate - Поддержать проект\n\n` +
    `Есть вопросы? Пиши @yessken 💬`;

  const keyboard = {
    inline_keyboard: [
      [{ text: '🏠 Главное меню', callback_data: 'start' }]
    ]
  };

  await sendMessageWithKeyboard(chatId, help, keyboard);
}

// Helper functions
async function sendMessage(chatId, text) {
  return axios.post(`${TELEGRAM_API}/sendMessage`, {
    chat_id: chatId,
    text: text,
    parse_mode: 'HTML'
  });
}

async function sendMessageWithKeyboard(chatId, text, keyboard, parseMode = 'HTML') {
  return axios.post(`${TELEGRAM_API}/sendMessage`, {
    chat_id: chatId,
    text: text,
    reply_markup: keyboard,
    parse_mode: parseMode
  });
}

async function editMessage(chatId, messageId, text, keyboard, parseMode = 'HTML') {
  return axios.post(`${TELEGRAM_API}/editMessageText`, {
    chat_id: chatId,
    message_id: messageId,
    text: text,
    reply_markup: keyboard,
    parse_mode: parseMode
  });
}

async function answerCallback(queryId, text) {
  return axios.post(`${TELEGRAM_API}/answerCallbackQuery`, {
    callback_query_id: queryId,
    text: text
  });
}

// REST API endpoints for analytics
exports.getStats = functions.https.onRequest(async (req, res) => {
  const stats = {
    monthlyUsers: 156,
    totalEvents: mockEvents.length,
    activeOrganizers: 23,
    totalAttendees: mockEvents.reduce((sum, e) => sum + e.attendees, 0)
  };
  res.json(stats);
});

exports.getEvents = functions.https.onRequest(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const start = (page - 1) * limit;
  const end = start + limit;

  res.json({
    events: mockEvents.slice(start, end),
    total: mockEvents.length,
    page: page,
    pages: Math.ceil(mockEvents.length / limit)
  });
});
