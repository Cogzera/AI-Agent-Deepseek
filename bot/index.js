const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcodeTerminal = require('qrcode-terminal');
const qrcodeImage = require('qrcode');
const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const QR_EXPIRATION_MS = 2 * 60 * 1000;
const INIT_RETRY_DELAY_MS = 5000;
const MAX_EVENTS = 100;

let client = null;
let qrCodeBase64 = '';
let qrGeneratedAt = 0;
let connected = false;
let initializing = false;
let restartTimeout = null;
let restartAttempts = 0;
const events = [];

const pushEvent = (type, message, meta) => {
  const entry = { type, message, time: Date.now() };
  if (meta && Object.keys(meta).length > 0) {
    entry.meta = meta;
  }
  events.push(entry);
  if (events.length > MAX_EVENTS) {
    events.shift();
  }

  const prefix = `[${new Date(entry.time).toISOString()}][${type.toUpperCase()}]`;
  const detail = entry.meta && entry.meta.error ? ` :: ${entry.meta.error}` : '';

  if (type === 'error') {
    console.error(prefix, message, detail);
  } else if (type === 'warn') {
    console.warn(prefix, message);
  } else {
    console.log(prefix, message);
  }
};

const createClient = () =>
  new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
        '--disable-web-security',
        '--disable-features=VizDisplayCompositor',
        '--disable-background-timer-throttling',
        '--disable-backgrounding-occluded-windows',
        '--disable-renderer-backgrounding',
        '--disable-field-trial-config',
        '--disable-hang-monitor',
        '--disable-ipc-flooding-protection',
        '--disable-prompt-on-repost',
        '--disable-sync',
        '--force-color-profile=srgb',
        '--metrics-recording-only',
        '--no-first-run',
        '--enable-automation',
        '--password-store=basic',
        '--use-mock-keychain',
        '--single-process',
        '--memory-pressure-off'
      ],
      timeout: 60000
    }
  });

const attachClientEvents = (instance) => {
  instance.on('qr', (qr) => {
    qrcodeImage.toDataURL(qr, (err, url) => {
      if (err) {
        pushEvent('error', 'Erro ao gerar QR base64', { error: err?.message || String(err) });
        return;
      }

      qrCodeBase64 = url;
      qrGeneratedAt = Date.now();
      connected = false;
      initializing = false;
      pushEvent('qr', 'Novo QR code gerado', { expiresInMs: QR_EXPIRATION_MS });
    });

    qrcodeTerminal.generate(qr, { small: true });
  });

  instance.on('ready', () => {
    connected = true;
    qrCodeBase64 = '';
    qrGeneratedAt = 0;
    initializing = false;
    restartAttempts = 0;
    pushEvent('info', 'WhatsApp conectado');
  });

  instance.on('authenticated', () => {
    connected = true;
    qrCodeBase64 = '';
    qrGeneratedAt = 0;
    initializing = false;
    restartAttempts = 0;
    pushEvent('info', 'Sessao autenticada com sucesso');
  });

  instance.on('auth_failure', (message) => {
    connected = false;
    qrCodeBase64 = '';
    qrGeneratedAt = 0;
    initializing = false;
    pushEvent('error', 'Falha de autenticacao', { message });
    scheduleRestart();
  });

  instance.on('disconnected', (reason) => {
    connected = false;
    qrCodeBase64 = '';
    qrGeneratedAt = 0;
    initializing = false;
    pushEvent('warn', 'WhatsApp desconectado', { reason });
    scheduleRestart();
  });

  const handleIncomingMessage = async (msg) => {
    if (!msg || msg.fromMe || !msg.body) {
      return;
    }

    try {
      const rawBackendUrl =
        process.env.BACKEND_URL || 'https://agente-production-257f.up.railway.app';
      const backendUrl = rawBackendUrl.startsWith('http')
        ? rawBackendUrl
        : `https://${rawBackendUrl}`;



      const response = await axios.post(
        `${backendUrl}/ask`,
        {
          pergunta: msg.body,
          session_id: `whatsapp_${msg.from}`
        },
        { timeout: 15000 }
      );

      const resposta = response.data?.resposta;
      if (resposta) {
        await msg.reply(resposta);

      } else {
        await msg.reply('Desculpe, nao encontrei uma resposta para isso.');
        pushEvent('warn', 'Resposta vazia recebida do backend', { to: msg.from });
      }
    } catch (error) {
      pushEvent('error', 'Erro ao buscar resposta', {
        error: error?.response?.data || error?.message || String(error)
      });
      await msg.reply('Desculpe, ocorreu um erro ao buscar a resposta.');
    }
  };

  instance.on('message', handleIncomingMessage);
  instance.on('message_create', handleIncomingMessage);
};

const clearRestartTimeout = () => {
  if (restartTimeout) {
    clearTimeout(restartTimeout);
    restartTimeout = null;
  }
};

const recreateClient = async () => {
  clearRestartTimeout();
  initializing = false;

  if (client) {
    try {
      await client.destroy();
      pushEvent('info', 'Cliente anterior destruido com sucesso');
    } catch (err) {
      pushEvent('warn', 'Falha ao destruir cliente anterior', { error: err?.message || String(err) });
    }
  }

  // Limpar estado
  client = null;
  qrCodeBase64 = '';
  qrGeneratedAt = 0;
  connected = false;
  
  // Aguardar um pouco antes de recriar
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  client = createClient();
  attachClientEvents(client);
};

const scheduleRestart = (delay = INIT_RETRY_DELAY_MS) => {
  clearRestartTimeout();
  restartAttempts += 1;
  const computedDelay = Math.min(delay * restartAttempts, 60000);
  pushEvent('warn', 'Agendando reinicio do cliente', {
    delayMs: computedDelay,
    attempt: restartAttempts
  });

  restartTimeout = setTimeout(async () => {
    initializing = false;
    await recreateClient();
    startClient();
  }, computedDelay);
};

const startClient = () => {
  if (initializing) {
    return;
  }

  if (!client) {
    recreateClient().then(startClient);
    return;
  }

  initializing = true;
  pushEvent('info', 'Inicializando cliente WhatsApp...', { attempt: restartAttempts + 1 });

  client.initialize().catch((error) => {
    initializing = false;
    pushEvent('error', 'Erro ao inicializar WhatsApp', {
      error: error?.message || String(error)
    });
    scheduleRestart();
  });
};

// Inicializa client na carga
recreateClient().then(startClient);

// Criar app Express
const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/whatsapp/status', (req, res) => {
  res.json({
    connected,
    initializing,
    hasQr: Boolean(qrCodeBase64),
    qrGeneratedAt,
    recentEvents: events.slice(-10)
  });
});

app.get('/api/whatsapp/qrcode', async (req, res) => {
  if (connected) {
    return res.status(400).json({ message: 'Ja conectado.' });
  }

  const qrExpired =
    !qrCodeBase64 || (qrGeneratedAt && Date.now() - qrGeneratedAt > QR_EXPIRATION_MS);

  if (qrExpired) {
    qrCodeBase64 = '';
    qrGeneratedAt = 0;
    pushEvent('info', 'QR code expirado, solicitando novo');
    await recreateClient();
    startClient();
    return res.status(202).json({ message: 'Gerando novo QR code, aguarde...' });
  }

  if (!initializing) {
    startClient();
  }

  return res.json({ qrCode: qrCodeBase64, generatedAt: qrGeneratedAt });
});

app.get('/api/whatsapp/events', (req, res) => {
  const sinceParam = parseInt(req.query.since, 10);
  if (!Number.isNaN(sinceParam)) {
    return res.json({ events: events.filter((entry) => entry.time > sinceParam) });
  }
  res.json({ events });
});

app.post('/api/whatsapp/logout', async (req, res) => {
  try {
    if (!client) {
      await recreateClient();
      return res.json({ ok: true });
    }

    await client.logout();
    connected = false;
    qrCodeBase64 = '';
    qrGeneratedAt = 0;
    initializing = false;
    pushEvent('warn', 'Logout executado, gerando novo QR em instantes');
    scheduleRestart(1000);

    return res.json({ ok: true });
  } catch (error) {
    pushEvent('error', 'Erro no logout', {
      error: error?.message || String(error)
    });
    return res.status(500).json({ ok: false, error: error?.message || String(error) });
  }
});

app.post('/api/whatsapp/reset', async (req, res) => {
  try {
    clearRestartTimeout();
    restartAttempts = 0;
    
    if (client) {
      try {
        await client.destroy();
      } catch (err) {
        // Ignorar erros na destruição
      }
    }
    
    // Reset completo
    client = null;
    qrCodeBase64 = '';
    qrGeneratedAt = 0;
    connected = false;
    initializing = false;
    
    pushEvent('info', 'Reset completo executado');
    
    // Recriar após delay
    setTimeout(async () => {
      await recreateClient();
      startClient();
    }, 3000);
    
    return res.json({ ok: true, message: 'Reset completo executado' });
  } catch (error) {
    pushEvent('error', 'Erro no reset', {
      error: error?.message || String(error)
    });
    return res.status(500).json({ ok: false, error: error?.message || String(error) });
  }
});

const PORT = process.env.PORT || 8001;
app.listen(PORT, () => {
  pushEvent('info', `API WhatsApp ouvindo na porta ${PORT}`);
});
