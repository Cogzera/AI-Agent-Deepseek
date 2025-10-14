const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcodeTerminal = require('qrcode-terminal');
const qrcodeImage = require('qrcode');
const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const QR_EXPIRATION_MS = 2 * 60 * 1000;
const INIT_RETRY_DELAY_MS = 5000;

let client;
let qrCodeBase64 = '';
let qrGeneratedAt = 0;
let connected = false;
let initializing = false;
let restartTimeout = null;

const createClient = () =>
  new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
  });

const clearRestartTimeout = () => {
  if (restartTimeout) {
    clearTimeout(restartTimeout);
    restartTimeout = null;
  }
};

const scheduleRestart = (delay = INIT_RETRY_DELAY_MS) => {
  clearRestartTimeout();
  restartTimeout = setTimeout(() => {
    initializing = false;
    startClient();
  }, delay);
};

const startClient = () => {
  if (initializing) {
    return;
  }

  initializing = true;
  console.log('Inicializando cliente WhatsApp...');

  client.initialize().catch((error) => {
    initializing = false;
    console.error('Erro ao inicializar WhatsApp:', error?.message || error);
    scheduleRestart();
  });
};

client = createClient();

client.on('qr', (qr) => {
  qrcodeImage.toDataURL(qr, (err, url) => {
    if (err) {
      console.error('Erro ao gerar QR base64:', err?.message || err);
      return;
    }

    qrCodeBase64 = url;
    qrGeneratedAt = Date.now();
    connected = false;
    initializing = false;
    console.log('Novo QR code disponivel. Aguarde a leitura no WhatsApp.');
  });

  qrcodeTerminal.generate(qr, { small: true });
});

client.on('ready', () => {
  connected = true;
  qrCodeBase64 = '';
  qrGeneratedAt = 0;
  initializing = false;
  console.log('WhatsApp conectado!');
});

client.on('authenticated', () => {
  connected = true;
  qrCodeBase64 = '';
  qrGeneratedAt = 0;
  initializing = false;
  console.log('Sessao autenticada com sucesso.');
});

client.on('auth_failure', (message) => {
  connected = false;
  qrCodeBase64 = '';
  qrGeneratedAt = 0;
  initializing = false;
  console.error('Falha de autenticacao:', message);
  scheduleRestart();
});

client.on('disconnected', (reason) => {
  connected = false;
  qrCodeBase64 = '';
  qrGeneratedAt = 0;
  initializing = false;
  console.warn('WhatsApp desconectado:', reason);
  scheduleRestart();
});

client.on('loading_screen', (percent, message) => {
  console.log('Carregando WhatsApp:', percent, message);
});

client.on('change_state', (state) => {
  console.log('Estado do WhatsApp:', state);
});

client.on('message', async (msg) => {
  if (msg.fromMe || !msg.body) {
    return;
  }

  try {
    const rawBackendUrl =
      process.env.BACKEND_URL || 'https://agente-production-257f.up.railway.app';
    const backendUrl = rawBackendUrl.startsWith('http')
      ? rawBackendUrl
      : `https://${rawBackendUrl}`;

    console.log(`Enviando pergunta para ${backendUrl}/ask`);
    console.log(`Pergunta recebida: ${msg.body}`);

    const response = await axios.post(`${backendUrl}/ask`, {
      pergunta: msg.body,
      session_id: `whatsapp_${msg.from}`
    });

    const resposta = response.data?.resposta;
    if (resposta) {
      await msg.reply(resposta);
      console.log('Resposta enviada com sucesso.');
    } else {
      await msg.reply('Desculpe, nao encontrei uma resposta para isso.');
      console.warn('Resposta vazia recebida do backend.');
    }
  } catch (error) {
    console.error('Erro ao buscar resposta:', error?.response?.data || error.message);
    await msg.reply('Desculpe, ocorreu um erro ao buscar a resposta.');
  }
});

app.get('/api/whatsapp/status', (req, res) => {
  res.json({
    connected,
    initializing,
    hasQr: Boolean(qrCodeBase64),
    qrGeneratedAt
  });
});

app.get('/api/whatsapp/qrcode', (req, res) => {
  if (connected) {
    return res.status(400).json({ message: 'Ja conectado.' });
  }

  const qrExpired =
    !qrCodeBase64 || (qrGeneratedAt && Date.now() - qrGeneratedAt > QR_EXPIRATION_MS);

  if (qrExpired) {
    qrCodeBase64 = '';
    qrGeneratedAt = 0;
    startClient();
    return res.status(202).json({ message: 'Gerando novo QR code, aguarde...' });
  }

  if (!initializing) {
    startClient();
  }

  return res.json({ qrCode: qrCodeBase64, generatedAt: qrGeneratedAt });
});

app.post('/api/whatsapp/logout', async (req, res) => {
  try {
    if (!client) {
      return res.status(500).json({ error: 'Cliente nao inicializado.' });
    }

    await client.logout();
    connected = false;
    qrCodeBase64 = '';
    qrGeneratedAt = 0;
    initializing = false;
    scheduleRestart(1000);

    console.log('Logout executado. Um novo QR sera gerado em instantes.');
    return res.json({ ok: true });
  } catch (error) {
    console.error('Erro no logout:', error?.message || error);
    return res.status(500).json({ ok: false, error: error?.message || String(error) });
  }
});

const PORT = process.env.PORT || 8001;
app.listen(PORT, () => {
  console.log(`API WhatsApp ouvindo na porta ${PORT}`);
  startClient();
});
