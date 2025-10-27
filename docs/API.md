# 📡 API Reference

Documentação completa da API do Agente Muzza.

## 🔗 Base URL

- **Desenvolvimento:** `http://localhost:8000`
- **Produção:** `https://seu-backend.railway.app`

## 🔐 Autenticação

A API usa autenticação simples por credenciais para o painel administrativo.

### Login Padrão
- **Email:** `admin@muzza.com`
- **Senha:** `muzza123`

## 📋 Endpoints Principais

### 1. Health Check

**GET** `/`

Verifica se o servidor está funcionando.

```bash
curl -X GET "http://localhost:8000/"
```

**Resposta:**
```json
{
  "status": "ok",
  "message": "Santuário Vagafogo Backend funcionando"
}
```

### 2. Enviar Pergunta para IA

**POST** `/ask`

Envia uma pergunta para o sistema de IA e recebe uma resposta.

**Body:**
```json
{
  "pergunta": "Olá, como você pode me ajudar?",
  "session_id": "opcional-uuid-da-sessao"
}
```

**Resposta:**
```json
{
  "resposta": "Olá! Sou o assistente virtual...",
  "session_id": "uuid-da-sessao"
}
```

**Exemplo cURL:**
```bash
curl -X POST "http://localhost:8000/ask" \
  -H "Content-Type: application/json" \
  -d '{
    "pergunta": "Qual é o horário de funcionamento?",
    "session_id": "test-session-123"
  }'
```

### 3. Gerenciar Prompt Personalizado

#### Obter Prompt Atual
**GET** `/api/prompt`

```bash
curl -X GET "http://localhost:8000/api/prompt"
```

**Resposta:**
```json
{
  "prompt": "Você é um assistente virtual prestativo..."
}
```

#### Atualizar Prompt
**POST** `/api/prompt`

**Body:**
```json
{
  "prompt": "Novo prompt personalizado para o assistente..."
}
```

**Resposta:**
```json
{
  "ok": true,
  "saved_length": 150,
  "preview": "Novo prompt personalizado..."
}
```

### 4. Forçar Prompt da Barbearia

**POST** `/api/force-barbearia-prompt`

Aplica um prompt pré-configurado para barbearias.

```bash
curl -X POST "http://localhost:8000/api/force-barbearia-prompt"
```

**Resposta:**
```json
{
  "ok": true,
  "message": "Prompt da Barbearia Modelo atualizado com sucesso",
  "size": 1250
}
```

### 5. Recarregar Engine

**POST** `/reload`

Recarrega o sistema de IA e limpa cache.

```bash
curl -X POST "http://localhost:8000/reload"
```

**Resposta:**
```json
{
  "ok": true
}
```

## 🤖 API do Bot WhatsApp

### Base URL Bot
- **Desenvolvimento:** `http://localhost:8001`
- **Produção:** `https://seu-bot.railway.app`

### 1. Status do WhatsApp

**GET** `/api/whatsapp/status`

Verifica o status da conexão WhatsApp.

```bash
curl -X GET "http://localhost:8001/api/whatsapp/status"
```

**Resposta:**
```json
{
  "connected": true,
  "initializing": false,
  "hasQr": false,
  "qrGeneratedAt": 0,
  "restartAttempts": 0,
  "disabled": false,
  "recentEvents": [],
  "message": "Normal"
}
```

### 2. Obter QR Code

**GET** `/api/whatsapp/qrcode`

Obtém o QR code para conectar WhatsApp.

```bash
curl -X GET "http://localhost:8001/api/whatsapp/qrcode"
```

**Resposta (quando disponível):**
```json
{
  "qrCode": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
  "generatedAt": 1640995200000
}
```

**Resposta (quando conectado):**
```json
{
  "message": "Ja conectado."
}
```

### 3. Logs de Eventos

**GET** `/api/whatsapp/events`

Obtém logs de eventos do bot.

**Query Parameters:**
- `since` (opcional): Timestamp para filtrar eventos

```bash
curl -X GET "http://localhost:8001/api/whatsapp/events?since=1640995200000"
```

**Resposta:**
```json
{
  "events": [
    {
      "type": "info",
      "message": "WhatsApp conectado",
      "time": 1640995200000
    }
  ]
}
```

### 4. Logout do WhatsApp

**POST** `/api/whatsapp/logout`

Desconecta o WhatsApp e gera novo QR.

```bash
curl -X POST "http://localhost:8001/api/whatsapp/logout"
```

**Resposta:**
```json
{
  "ok": true
}
```

### 5. Reset Completo

**POST** `/api/whatsapp/reset`

Executa reset completo do bot WhatsApp.

```bash
curl -X POST "http://localhost:8001/api/whatsapp/reset"
```

**Resposta:**
```json
{
  "ok": true,
  "message": "Reset completo executado"
}
```

## 🔧 Endpoints de Debug

### 1. Debug do Prompt em Memória

**GET** `/debug/memory-prompt`

Visualiza o prompt atual em memória.

```bash
curl -X GET "http://localhost:8000/debug/memory-prompt"
```

**Resposta:**
```json
{
  "prompt_length": 150,
  "prompt_preview": "Você é um assistente virtual...",
  "prompt_full": "Prompt completo aqui..."
}
```

### 2. Testar Resposta

**POST** `/debug/test-response`

Testa uma resposta usando o prompt atual.

**Body:**
```json
{
  "pergunta": "Teste de pergunta"
}
```

**Resposta:**
```json
{
  "prompt_usado": "Você é um assistente...",
  "prompt_final": "Prompt final formatado...",
  "pergunta": "Teste de pergunta"
}
```

## 📊 Códigos de Status HTTP

| Código | Significado |
|--------|-------------|
| 200 | Sucesso |
| 202 | Aceito (processando) |
| 400 | Requisição inválida |
| 401 | Não autorizado |
| 404 | Não encontrado |
| 500 | Erro interno do servidor |

## 🚨 Tratamento de Erros

### Formato de Erro Padrão
```json
{
  "ok": false,
  "error": "Descrição do erro",
  "code": "ERROR_CODE"
}
```

### Erros Comuns

#### 1. API Key Inválida
```json
{
  "resposta": "Desculpe, estou com dificuldades técnicas no momento. Tente novamente em instantes."
}
```

#### 2. WhatsApp Desconectado
```json
{
  "connected": false,
  "message": "WhatsApp desconectado",
  "reason": "auth_failure"
}
```

#### 3. Sessão Expirada
```json
{
  "message": "Gerando novo QR code, aguarde..."
}
```

## 📝 Exemplos de Uso

### JavaScript/Node.js
```javascript
// Enviar pergunta para IA
const response = await fetch('http://localhost:8000/ask', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    pergunta: 'Como posso agendar um horário?',
    session_id: 'user-123'
  })
});

const data = await response.json();
console.log(data.resposta);
```

### Python
```python
import requests

# Verificar status do WhatsApp
response = requests.get('http://localhost:8001/api/whatsapp/status')
status = response.json()

if status['connected']:
    print("WhatsApp conectado!")
else:
    print("WhatsApp desconectado")
```

### cURL Completo
```bash
# Fluxo completo de teste
# 1. Verificar backend
curl http://localhost:8000/

# 2. Enviar pergunta
curl -X POST http://localhost:8000/ask \
  -H "Content-Type: application/json" \
  -d '{"pergunta": "Olá!"}'

# 3. Verificar WhatsApp
curl http://localhost:8001/api/whatsapp/status

# 4. Obter QR se necessário
curl http://localhost:8001/api/whatsapp/qrcode
```

## 🔄 Rate Limiting

- **Backend:** 100 requisições por minuto por IP
- **Bot WhatsApp:** 50 requisições por minuto por IP
- **Headers de resposta incluem limites atuais**

## 📚 SDKs e Bibliotecas

### JavaScript/TypeScript
```bash
npm install axios  # Para requisições HTTP
```

### Python
```bash
pip install requests  # Para requisições HTTP
```

---

**Próximos passos:** [Configuração Avançada](./CONFIGURATION.md) | [Guia de Instalação](./INSTALLATION.md)