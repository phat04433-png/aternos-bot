const express = require('express');
const bedrock = require('bedrock-protocol');

const app = express();
app.get('/', (req, res) => res.send('Bot dang chay!'));
app.listen(process.env.PORT || 3000);

function createBot() {
  const client = bedrock.createClient({
    host: 'Vuacuathan-Dh72.aternos.me',
    port: 19132,
    username: 'oo1567478@gmail.com',
    offline: false
  });

  client.on('spawn', () => console.log('Bot da vao server thanh cong!'));
  client.on('close', () => setTimeout(createBot, 10000));
  client.on('error', (err) => console.log('Loi:', err.message));
}

createBot();
