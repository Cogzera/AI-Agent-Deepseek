# 🔧 Backend - Sistema de Chatbot

> **API FastAPI para o sistema de chatbot inteligente**

Este é o backend do sistema de chatbot, construído com FastAPI e integração com APIs de IA.

## 🚀 Funcionalidades

- **API REST** - Endpoints para comunicação com frontend e bot
- **Engine de IA** - Integração com DeepSeek API
- **Gerenciamento de Sessões** - Controle de conversas por usuário
- **Base de Conhecimento** - Sistema de perguntas e respostas
- **Configuração Dinâmica** - Prompts personalizáveis em tempo real
- **CORS** - Configurado para múltiplos domínios

## 🛠️ Tecnologias

- **FastAPI** - Framework web moderno e rápido
- **LlamaIndex** - Framework para aplicações LLM
- **DeepSeek API** - Modelo de IA conversacional
- **Pandas** - Manipulação de dados CSV
- **Python-dotenv** - Gerenciamento de variáveis de ambiente
- **Uvicorn** - Servidor ASGI de alta performance

## 📦 Instalação

### Pré-requisitos
- Python 3.8+
- Conta DeepSeek API

### Configuração
```bash
# Instalar dependências
pip install -r requirements.txt

# Configurar variáveis de ambiente
cp .env.example .env
# Edite o arquivo .env com suas chaves

# Iniciar servidor
python main.py
```

### Variáveis de Ambiente
```env
DEEPSEEK_API_KEY=sua_chave_deepseek_aqui
OPENAI_API_KEY=sua_chave_backup_opcional
PORT=8000
```

## 🔗 Endpoints Principais

### Saúde do Sistema
- `GET /` - Health check

### IA e Conversação
- `POST /ask` - Enviar pergunta para IA
- `POST /reload` - Recarregar engine

### Configuração
- `GET /api/prompt` - Obter prompt atual
- `POST /api/prompt` - Atualizar prompt
- `POST /api/force-barbearia-prompt` - Aplicar prompt pré-configurado

### Debug
- `GET /debug/memory-prompt` - Visualizar prompt em memória
- `POST /debug/test-response` - Testar resposta

## 📊 Estrutura de Arquivos

```
backend/
├── data/                   # Base de conhecimento
│   ├── base.csv           # Perguntas e respostas
│   ├── prompt.txt         # Prompt padrão
│   └── qa_log.csv         # Log de conversas
├── main.py                # Servidor principal
├── qa_engine.py           # Engine de IA
├── qa_crud.py             # CRUD para Q&A
├── loader.py              # Carregador de dados
├── requirements.txt       # Dependências
├── .env.example          # Exemplo de variáveis
├── Procfile              # Configuração Railway
└── railway.json          # Configuração Railway
```

## 🔧 Configuração Avançada

### Personalização do Prompt
O sistema permite configuração dinâmica do prompt através do endpoint `/api/prompt`. O prompt é mantido em memória para performance.

### Sistema de Sessões
- Cada conversa tem um `session_id` único
- Histórico limitado a 10 mensagens por sessão
- Cache limpo automaticamente ao atualizar prompt

### Integração com IA
- Suporte primário: DeepSeek API
- Fallback: OpenAI API (opcional)
- Timeout configurável para requisições
- Tratamento de erros robusto

## 🚀 Deploy

### Railway
```bash
# Conectar ao Railway
railway login
railway init

# Configurar variáveis
railway variables set DEEPSEEK_API_KEY=sua_chave

# Deploy
railway up
```

### Docker
```bash
# Build
docker build -t chatbot-backend .

# Run
docker run -p 8000:8000 -e DEEPSEEK_API_KEY=sua_chave chatbot-backend
```

## 🧪 Testes

```bash
# Instalar dependências de teste
pip install pytest pytest-cov

# Executar testes
pytest

# Com coverage
pytest --cov=.
```

## 📝 Logs

O sistema registra:
- Requisições recebidas
- Respostas da IA
- Erros e exceções
- Atualizações de configuração

## 🔒 Segurança

- Validação de entrada com Pydantic
- CORS configurado adequadamente
- API keys em variáveis de ambiente
- Rate limiting (recomendado para produção)

## 🤝 Contribuindo

Veja [CONTRIBUTING.md](../CONTRIBUTING.md) para diretrizes de contribuição.

---

**Parte do projeto [Sistema de Chatbot](../README.md)**