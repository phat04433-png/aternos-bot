const express = require('express');
const mineflayer = require('mineflayer');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.status(200).send('Bot_Treo_247 dang hoat dong!');
});

app.listen(PORT, () => {
  console.log(`Web server chay tai cong ${PORT}`);
});

const CONFIG = {
  host: 'Vuacuathan-Dh72.aternos.me',
  port: 50919, // Nhớ sửa lại số cổng mới nếu server Aternos vừa Restart xong bị đổi port
  username: 'Bot_Treo_247',
  version: '1.21.4'
};

let isReconnecting = false;

function scheduleReconnect() {
  if (isReconnecting) return;
  isReconnecting = true;
  console.log('Thu ket noi lai sau 10 giay...');
  setTimeout(() => {
    isReconnecting = false;
    createBot();
  }, 10000);
}

function createBot() {
  console.log(`Dang ket noi toi ${CONFIG.host}:${CONFIG.port}...`);

  const bot = mineflayer.createBot({
    host: CONFIG.host,
    port: CONFIG.port,
    username: CONFIG.username,
    version: CONFIG.version,
    hideErrors: false
  });

  let antiAfkInterval = null;

  bot.on('login', () => {
    console.log(`Da dang nhap vao server (Phien ban: ${bot.version})`);
  });

  bot.on('spawn', () => {
    console.log('Bot da vao game thanh cong!');
    if (antiAfkInterval) clearInterval(antiAfkInterval);

    antiAfkInterval = setInterval(() => {
      if (!bot.entity) return;
      bot.setControlState('jump', true);
      setTimeout(() => {
        if (bot.entity) bot.setControlState('jump', false);
      }, 400);
    }, 15000);
  });

  bot.on('kicked', (reason) => {
    console.log('Bot bi kick khoi server:', reason);
  });

  bot.on('error', (err) => {
    console.log('Loi ket noi:', err.message);
  });

  bot.on('end', () => {
    if (antiAfkInterval) {
      clearInterval(antiAfkInterval);
      antiAfkInterval = null;
    }
    console.log('Mat ket noi voi server.');
    scheduleReconnect();
  });
}

createBot();
