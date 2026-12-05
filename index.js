const mineflayer = require('mineflayer');

// منع توقف البوت عند وصول رسالة شات غير مفهومة من السيرفر
process.on('uncaughtException', (err) => console.log('تم تجاهل خطأ غير متوقع:', err.message));

const botArgs = {
  host: 'loueyxd.aternos.me',
  port: 11312,
  username: 'AternosBot',
  version: false,
  physicsEnabled: false,
  hideErrors: true // يتجاهل أخطاء الشات تلقائياً
};

function createBot() {
  const bot = mineflayer.createBot(botArgs);

  bot.on('spawn', () => {
    console.log('دخل البوت إلى السيرفر واستقر بنجاح!');
    setInterval(() => {
      bot.swingArm('right');
      bot.setControlState('sneak', true);
      setTimeout(() => {
        bot.setControlState('sneak', false);
      }, 500);
    }, 10000);
  });

  bot.on('end', () => {
    console.log('فصل البوت، إعادة الاتصال بعد 10 ثوانٍ...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('خطأ:', err.message));
}

createBot();
