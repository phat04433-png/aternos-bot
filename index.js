const express = require('express');
const mineflayer = require('mineflayer');

const app = express();
app.get('/', (req, res) => res.send('Bot dang chay!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'Vuacuathan-Dh72.aternos.me',
    port: 50919,
    username: 'Bot_Treo_247',
    version: '1.21.4'
  });

  bot.on('spawn', () => {
    console.log('Bot da vao server thanh cong!');
    setInterval(() => {
      if (!bot.entity) return;
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 15000);
  });

  bot.on('end', () => setTimeout(const express = require('express');
const mineflayer = require('mineflayer');

const app = express();
app.get('/', (req, res) => res.send('Bot dang chay!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'Vuacuathan-Dh72.aternos.me',
    port: 50919,
    username: 'Bot_Treo_247',
    version: '1.21.4'
  });

  let jumpInterval;

  bot.on('spawn', () => {
    console.log('Bot da vao server thanh cong!');
    jumpInterval = setInterval(() => {
      if (!bot.entity) return;
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 15000);
  });

  bot.on('end', () => {
    clearInterval(jumpInterval);
    console.log('Bot mat ket noi, thu lai sau 10 giay...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => console.log('Loi:', err.message));
}

createBot();
, 10000));
  bot.on('error', (err) => console.log('Loi:', err.message));
}

createBot();
