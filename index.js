const mineflayer = require('mineflayer');

const botArgs = {
  host: 'loueyxd.aternos.me',
  port: 11312,
  username: 'AternosBot',
  version: false,
  physicsEnabled: false // هذا السطر يمنع خطأ Invalid move player packet نهائياً
};

function createBot() {
  const bot = mineflayer.createBot(botArgs);

  bot.on('spawn', () => {
    console.log('دخل البوت إلى السيرفر واستقر بنجاح!');
    
    // تفعيل الفيزياء بعد ثانيتين من الدخول بأمان أو الاكتفاء بتلويح اليد والانحناء
    setInterval(() => {
      bot.swingArm('right'); // يحرك يده لمنع الطرد بسبب الخمول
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

  bot.on('error', (err) => console.log('خطأ:', err));
}

createBot();
