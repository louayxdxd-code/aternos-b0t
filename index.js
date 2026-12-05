const mineflayer = require('mineflayer');

const botArgs = {
  host: 'loueyxd.aternos.me', // بدون المنفذ
  port: 11312, // ضع رقم المنفذ (Port) الخاص بسيرفرك
  username: 'aternos bot',
  version: false // أو اكتب إصدار السيرفر مثل '1.20.4'
};

function createBot() {
  const bot = mineflayer.createBot(botArgs);

  bot.on('spawn', () => {
    console.log('دخل البوت إلى السيرفر بنجاح!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => {
    console.log('فصل البوت، إعادة الاتصال بعد 10 ثوانٍ...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('خطأ:', err));
}

createBot();
