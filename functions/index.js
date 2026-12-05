const { onRequest } = require('firebase-functions/v2/https');
const admin = require('firebase-admin');
const axios = require('axios');
const lib = require('./lib');

admin.initializeApp();

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const WEBHOOK_SECRET = process.env.TELEGRAM_WEBHOOK_SECRET;
const TELEGRAM_API = `https://api.telegram.org/bot${TOKEN}`;

/** События, опубликованные организаторами; выдуманных данных нет. */
async function loadEvents() {
  const snapshot = await admin.database().ref('events').orderByChild('createdAt').limitToLast(100).once('value');
  return lib.normalizeEvents(snapshot.val());
}

const call = (method, payload) => axios.post(`${TELEGRAM_API}/${method}`, payload, { timeout: 8000 });

const sendView = (chatId, view) => call('sendMessage', {
  chat_id: chatId, text: view.text, parse_mode: 'HTML', disable_web_page_preview: true, reply_markup: view.keyboard,
});

const editView = (query, view) => call('editMessageText', {
  chat_id: query.message.chat.id, message_id: query.message.message_id, text: view.text,
  parse_mode: 'HTML', disable_web_page_preview: true, reply_markup: view.keyboard,
});

const commands = {
  '/start': (chatId) => sendView(chatId, lib.mainMenu()),
  '/events': async (chatId) => sendView(chatId, lib.eventsPage(await loadEvents(), 1)),
  '/create': (chatId) => sendView(chatId, {
    text: '📝 Создай событие в приложении:',
    keyboard: { inline_keyboard: [[{ text: '➕ Создать событие', web_app: { url: lib.APP_URL + '/create-event' } }]] },
  }),
  '/organizer': (chatId) => sendView(chatId, {
    text: '🎯 Панель организатора:',
    keyboard: { inline_keyboard: [[{ text: 'Открыть панель', web_app: { url: lib.APP_URL + '/organizer/dashboard' } }]] },
  }),
  '/stats': async (chatId) => sendView(chatId, lib.statsMessage((await loadEvents()).length)),
  '/donate': (chatId) => sendView(chatId, lib.donateMessage()),
  '/help': (chatId) => sendView(chatId, lib.helpMessage()),
};

async function handleMessage(message) {
  const chatId = message.chat.id;
  if (message.successful_payment) {
    await call('sendMessage', { chat_id: chatId, text: 'Спасибо за поддержку! 💙' });
    return;
  }
  const parsed = lib.parseCommand(message.text);
  const handler = parsed && commands[parsed.command];
  if (handler) await handler(chatId);
}

async function handleCallback(query) {
  const data = query.data || '';
  if (query.message) {
    if (data.startsWith('page_')) {
      const events = await loadEvents();
      await editView(query, lib.eventsPage(events, lib.parsePage(data, Math.ceil(events.length / lib.PAGE_SIZE))));
    } else if (data === 'start') await editView(query, lib.mainMenu());
    else if (data === 'help') await editView(query, lib.helpMessage());
    else if (data === 'stats') await editView(query, lib.statsMessage((await loadEvents()).length));
    else if (data === 'donate') await editView(query, lib.donateMessage());
    else if (data.startsWith('donate_')) {
      const amount = lib.parseDonation(data);
      if (amount) {
        await call('sendInvoice', {
          chat_id: query.message.chat.id, title: 'Поддержка Astana Party',
          description: 'Спасибо, что помогаешь развивать афишу Астаны!',
          payload: `donate_${amount}`, provider_token: '', currency: 'XTR', prices: [{ label: 'Поддержка', amount }],
        });
      }
    }
  }
  await call('answerCallbackQuery', { callback_query_id: query.id });
}

// Telegram webhook. Секрет задаётся при setWebhook (secret_token) и приходит в заголовке.
exports.telegramWebhook = onRequest(async (req, res) => {
  if (!TOKEN || !WEBHOOK_SECRET) {
    console.error('TELEGRAM_BOT_TOKEN and TELEGRAM_WEBHOOK_SECRET must be configured');
    res.sendStatus(503);
    return;
  }
  if (req.method !== 'POST' || req.get('x-telegram-bot-api-secret-token') !== WEBHOOK_SECRET) {
    res.sendStatus(403);
    return;
  }
  try {
    const { message, callback_query: callbackQuery, pre_checkout_query: preCheckout } = req.body || {};
    if (preCheckout) await call('answerPreCheckoutQuery', { pre_checkout_query_id: preCheckout.id, ok: true });
    else if (message) await handleMessage(message);
    else if (callbackQuery) await handleCallback(callbackQuery);
    res.status(200).send('OK');
  } catch (error) {
    // Ответ 200 не даёт Telegram бесконечно повторять апдейт, который всё равно падает.
    console.error('Webhook error:', error.message);
    res.status(200).send('OK');
  }
});
