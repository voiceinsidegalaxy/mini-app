const express = require('express');
const crypto = require('crypto');
const app = express();

// 🔑 Вставь сюда API-ключ из Tribute (Dashboard → Settings → API Keys)
const TRIBUTE_API_KEY = '2a524af7-747d-491d-b5eb-81897074';

// Хранилище оплативших (в памяти, для теста)
// В продакшене замени на SQLite/Postgres/файл
const paidUsers = new Set();

// Нужно сырое тело запроса для проверки подписи
app.use(express.json({
  verify: (req, res, buf) => { req.rawBody = buf; }
}));

// ============================================
// Вебхук от Tribute
// ============================================
app.post('/webhook/tribute', (req, res) => {
  const signature = req.headers['trbt-signature'];

  if (!signature) {
    console.log('❌ Нет подписи trbt-signature');
    return res.status(401).send('No signature');
  }

  // Вычисляем ожидаемую подпись: HMAC-SHA256 от сырого тела запроса
  const expected = crypto
    .createHmac('sha256', TRIBUTE_API_KEY)
    .update(req.rawBody)
    .digest('hex');

  if (signature !== expected) {
    console.log('❌ Неверная подпись');
    return res.status(401).send('Invalid signature');
  }

  const { name, payload } = req.body;

  // Новая покупка цифрового товара
  if (name === 'new_digital_product') {
    const telegramUserId = payload.telegram_user_id;
    const productName = payload.product_name;

    console.log(`✅ Покупка: user ${telegramUserId} купил "${productName}"`);
    paidUsers.add(telegramUserId);

    // 🔁 Здесь можно отправить пользователю сообщение в Telegram:
    // "Спасибо за покупку! Возвращайтесь в приложение, доступ открыт."
  }

  // Возврат покупки — отзываем доступ
  if (name === 'digital_product_refunded') {
    const telegramUserId = payload.telegram_user_id;
    console.log(`🔄 Возврат: user ${telegramUserId}, доступ отозван`);
    paidUsers.delete(telegramUserId);
  }

  res.status(200).json({ status: 'ok' });
});

// ============================================
// Проверка доступа (вызывается из Mini App)
// ============================================
app.get('/check-access', (req, res) => {
  const userId = parseInt(req.query.userId, 10);

  if (!userId || isNaN(userId)) {
    return res.status(400).json({ access: false, error: 'bad userId' });
  }

  const hasAccess = paidUsers.has(userId);
  console.log(`🔍 Проверка доступа для ${userId}: ${hasAccess}`);
  res.json({ access: hasAccess });
});

// ============================================
// Запуск
// ============================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
  console.log(`   Вебхук:   POST /webhook/tribute`);
  console.log(`   Доступ:   GET  /check-access?userId=...`);
});