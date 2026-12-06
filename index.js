const mineflayer = require('mineflayer');
const { pathfinder, Movements, goals } = require('mineflayer-pathfinder');

// منع توقف البوت عند وصول رسالة شات غير مفهومة من السيرفر
process.on('uncaughtException', (err) => console.log('تم تجاهل خطأ غير متوقع:', err.message));

const botArgs = {
  host: 'loueyxd.aternos.me',
  port: 11312,
  username: 'AternosBot',
  auth: 'offline',
  version: '1.21.1',
  physicsEnabled: true,
  hideErrors: true // يتجاهل أخطاء الشات تلقائياً
};

const delay = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function waitForStableSpawn(bot, isConnected) {
  for (let attempt = 0; attempt < 80 && isConnected(); attempt++) {
    if (bot.entity?.onGround && bot.blockAt(bot.entity.position)) return true;
    await delay(250);
  }

  if (!isConnected()) return false;
  throw new Error('انتهت مهلة انتظار تحميل العالم وثبات البوت على الأرض.');
}

async function moveRandomlyAndReturn(bot, spawnPosition, isConnected) {
  const movements = new Movements(bot);
  movements.canDig = false;
  movements.allowParkour = false;
  movements.allowSprinting = false;
  bot.pathfinder.setMovements(movements);

  while (isConnected()) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 4 + Math.random() * 4;
    const targetX = Math.floor(spawnPosition.x + Math.cos(angle) * distance);
    const targetZ = Math.floor(spawnPosition.z + Math.sin(angle) * distance);

    try {
      await bot.pathfinder.goto(new goals.GoalNearXZ(targetX, targetZ, 1));
      console.log(`وصل البوت لمكان عشوائي (${targetX}, ${targetZ})`);
      await delay(3000);
    } catch (err) {
      if (isConnected()) console.log('تعذر الوصول للمكان العشوائي:', err.message);
    }

    if (!isConnected()) break;

    try {
      await bot.pathfinder.goto(new goals.GoalNearXZ(spawnPosition.x, spawnPosition.z, 1));
      console.log('رجع البوت للسباون.');
    } catch (err) {
      if (isConnected()) console.log('تعذر الرجوع للسباون:', err.message);
    }

    await delay(5000);
  }
}

function createBot() {
  const bot = mineflayer.createBot(botArgs);
  bot.loadPlugin(pathfinder);
  let connected = true;
  let reconnectTimer;
  let spawnPosition;
  let movementStarted = false;

  bot.on('spawn', () => {
    console.log('دخل البوت إلى السيرفر واستقر بنجاح!');

    if (!movementStarted) {
      movementStarted = true;
      (async () => {
        if (!(await waitForStableSpawn(bot, () => connected))) return;
        spawnPosition = bot.entity.position.floored();
        await moveRandomlyAndReturn(bot, spawnPosition, () => connected);
      })()
        .catch((err) => console.log('خطأ في حركة البوت:', err.message));
    }
  });

  bot.on('kicked', (reason) => {
    console.log('تم طرد البوت:', JSON.stringify(reason));
    connected = false;
  });

  bot.on('end', (reason) => {
    connected = false;
    bot.pathfinder.stop();
    if (reconnectTimer) clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(createBot, 15000);
    console.log(`فصل البوت (${reason || 'سبب غير معروف'})، إعادة الاتصال بعد 15 ثانية...`);
  });

  bot.on('error', (err) => console.log('خطأ:', err.message));
}

createBot();
