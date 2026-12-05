const mineflayer = require('mineflayer');

const botArgs = {
  host: 'loueyxd.aternos.me',
  port: 11312,
  username: 'AternosBot',
  version: false
};

function createBot() {
  const bot = mineflayer.createBot(botArgs);

  bot.on('spawn', () => {
    console.log('دخل البوت إلى السيرفر بنجاح!');
    
    // يقفز وينحني (يركب/يجلس) باستمرار لتجنب الطرد وإبقاء الاتصال نشطاً
    setInterval(() => {
      bot.setControlState('jump', true);
      bot.setControlState('sneak', true);
      
      setTimeout(() => {
        bot.setControlState('jump', false);
        bot.setControlState('sneak', false);
      }, 500);
    }, 3000);
  });

  bot.on('end', () => {
    console.log('فصل البوت، إعادة الاتصال بعد 10 ثوانٍ...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('خطأ:', err));
}

createBot();
