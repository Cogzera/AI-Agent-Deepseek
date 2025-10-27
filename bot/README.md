# 🤖 Bot WhatsApp - Sistema de Chatbot

> **Bot automatizado para WhatsApp com integração de IA**

Sistema de bot WhatsApp construído com whatsapp-web.js para automatizar conversas e integrar com o backend de IA.

## ✨ Funcionalidades

- **Integração WhatsApp** - Conexão via whatsapp-web.js
- **QR Code Automático** - Geração e renovação automática
- **Respostas Inteligentes** - Integração com backend de IA
- **Gerenciamento de Sessões** - Controle por usuário
- **Logs Detalhados** - Monitoramento em tempo real
- **Auto-Recovery** - Reconexão automática em falhas
- **API REST** - Endpoints para controle externo

## 🛠️ Tecnologias

- **whatsapp-web.js** - Biblioteca para integração WhatsApp
- **Puppeteer** - Automação do navegador Chrome
- **Express.js** - Framework web para API REST
- **QRCode** - Geração de códigos QR
- **Axios** - Cliente HTTP para comunicação com backend
- **CORS** - Configuração para requisições cross-origin

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- Chrome/Chromium instalado
- Backend do Agente Muzza rodando

### Configuração
```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Produção
npm start
```

### Variáveis de Ambiente
```env
# .env
BACKEND_URL=http://localhost:8000
PORT=8001
NODE_ENV=production
```

## 🏗️ Arquitetura

```
Bot WhatsApp
├── Puppeteer Engine
│   ├── Chrome Headless
│   ├── WhatsApp Web
│   └── Session Management
├── API REST
│   ├── Status Endpoints
│   ├── QR Code Generation
│   └── Control Commands
└── Backend Integration
    ├── Message Processing
    ├── AI Response
    └── Session Tracking
```

## 🔗 Endpoints da API

### Status e Monitoramento
- `GET /api/whatsapp/status` - Status da conexão
- `GET /api/whatsapp/events` - Logs de eventos
- `GET /api/whatsapp/qrcode` - Obter QR code

### Controle
- `POST /api/whatsapp/logout` - Desconectar WhatsApp
- `POST /api/whatsapp/reset` - Reset completo

## 📱 Fluxo de Funcionamento

### 1. Inicialização
```javascript
// Criar cliente WhatsApp
const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: puppeteerOptions
});

// Anexar eventos
client.on('qr', handleQR);
client.on('ready', handleReady);
client.on('message', handleMessage);
```

### 2. Geração de QR Code
```javascript
client.on('qr', (qr) => {
  // Gerar QR code em base64
  qrcodeImage.toDataURL(qr, (err, url) => {
    qrCodeBase64 = url;
    qrGeneratedAt = Date.now();
  });
});
```

### 3. Processamento de Mensagens
```javascript
const handleMessage = async (msg) => {
  if (!msg.fromMe && msg.body) {
    // Enviar para backend de IA
    const response = await axios.post(`${backendUrl}/ask`, {
      pergunta: msg.body,
      session_id: `whatsapp_${msg.from}`
    });
    
    // Responder no WhatsApp
    await msg.reply(response.data.resposta);
  }
};
```

## ⚙️ Configuração do Puppeteer

### Otimizações para Produção
```javascript
const puppeteerOptions = {
  headless: 'new',
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--single-process',
    '--memory-pressure-off',
    '--max_old_space_size=512'
  ],
  timeout: 120000
};
```

### Configurações de Memória
- **Limite de memória:** 512MB
- **Processo único:** Reduz overhead
- **Cache desabilitado:** Economia de recursos
- **GPU desabilitada:** Compatibilidade com servidores

## 🔄 Sistema de Recovery

### Auto-Restart
```javascript
const scheduleRestart = (delay = 5000) => {
  const computedDelay = Math.min(delay * restartAttempts, 120000);
  
  setTimeout(async () => {
    await recreateClient();
    startClient();
  }, computedDelay);
};
```

### Tratamento de Erros
- **Auth Failure:** Gera novo QR automaticamente
- **Disconnection:** Tenta reconectar em 5s
- **Timeout:** Reinicia cliente após 2min
- **Memory Limit:** Restart com limpeza de cache

## 📊 Monitoramento

### Logs de Eventos
```javascript
const events = [];

const pushEvent = (type, message, meta) => {
  events.push({
    type,
    message,
    time: Date.now(),
    meta
  });
  
  // Manter apenas últimos 100 eventos
  if (events.length > 100) {
    events.shift();
  }
};
```

### Tipos de Eventos
- **info:** Conexões e operações normais
- **warn:** Desconexões e timeouts
- **error:** Falhas críticas
- **qr:** Geração de QR codes

## 🚀 Deploy

### Railway
```bash
# Configurar variáveis
railway variables set BACKEND_URL=https://seu-backend.railway.app
railway variables set NODE_ENV=production

# Deploy
railway up
```

### Heroku
```bash
# Configurar buildpacks
heroku buildpacks:add heroku/nodejs
heroku buildpacks:add jontewks/puppeteer

# Configurar variáveis
heroku config:set BACKEND_URL=https://seu-backend.herokuapp.com

# Deploy
git push heroku main
```

### Docker
```bash
# Build
docker build -t chatbot-bot .

# Run
docker run -p 8001:8001 \
  -e BACKEND_URL=http://backend:8000 \
  -v ./wwebjs_auth:/app/.wwebjs_auth \
  chatbot-bot
```

## 🔧 Configuração Avançada

### Timeout Personalizado
```javascript
const QR_EXPIRATION_MS = 2 * 60 * 1000; // 2 minutos
const INIT_RETRY_DELAY_MS = 5000; // 5 segundos
const MAX_EVENTS = 100; // Máximo de eventos em memória
```

### Filtros de Mensagem
```javascript
const handleMessage = async (msg) => {
  // Ignorar mensagens próprias
  if (msg.fromMe) return;
  
  // Ignorar mensagens vazias
  if (!msg.body || msg.body.trim() === '') return;
  
  // Processar apenas mensagens de texto
  if (msg.type !== 'chat') return;
  
  // Sua lógica aqui...
};
```

## 🧪 Testes

### Teste Local
```bash
# Iniciar bot
npm start

# Verificar status
curl http://localhost:8001/api/whatsapp/status

# Obter QR code
curl http://localhost:8001/api/whatsapp/qrcode
```

### Teste de Integração
```bash
# Testar comunicação com backend
curl -X POST http://localhost:8000/ask \
  -H "Content-Type: application/json" \
  -d '{"pergunta": "teste", "session_id": "test"}'
```

## 🔒 Segurança

### Proteções Implementadas
- **Validação de origem:** Apenas mensagens válidas
- **Rate limiting:** Controle de spam
- **Session isolation:** Dados isolados por usuário
- **Error handling:** Não exposição de dados sensíveis

### Dados Armazenados
- **Sessão WhatsApp:** `.wwebjs_auth/`
- **Cache temporário:** Memória apenas
- **Logs:** Últimos 100 eventos apenas

## 📈 Performance

### Otimizações
- **Single process:** Reduz uso de CPU
- **Memory limits:** Previne vazamentos
- **Event cleanup:** Remove eventos antigos
- **Connection pooling:** Reutiliza conexões HTTP

### Métricas Típicas
- **Startup time:** 30-60 segundos
- **Memory usage:** 200-400MB
- **Response time:** < 2 segundos
- **Uptime:** > 99% com auto-recovery

## 🐛 Troubleshooting

### Problemas Comuns

#### QR Code não aparece
```bash
# Verificar logs
curl http://localhost:8001/api/whatsapp/events

# Forçar reset
curl -X POST http://localhost:8001/api/whatsapp/reset
```

#### Bot não responde
```bash
# Verificar conexão com backend
curl http://localhost:8000/

# Verificar status do bot
curl http://localhost:8001/api/whatsapp/status
```

#### Erro de memória
```bash
# Aumentar limite de memória
export NODE_OPTIONS="--max-old-space-size=1024"
npm start
```

## 🤝 Contribuindo

Veja [CONTRIBUTING.md](../CONTRIBUTING.md) para diretrizes de contribuição.

### Padrões de Código
- Use async/await para operações assíncronas
- Trate todos os erros adequadamente
- Mantenha logs informativos
- Documente funções complexas

---

**Parte do projeto [Sistema de Chatbot](../README.md)**