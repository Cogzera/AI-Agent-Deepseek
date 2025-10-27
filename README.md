# 🤖 Sistema Completo de Chatbot com IA

> **Sistema profissional de chatbot inteligente com painel administrativo web e integração WhatsApp**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://www.python.org/downloads/)
[![React](https://img.shields.io/badge/React-18+-61DAFB.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688.svg)](https://fastapi.tiangolo.com/)

[🇺🇸 English Version](./README_EN.md) | [📖 Documentação](./docs/) | [🚀 Demo Live](https://lightgrey-lyrebird-872902.hostingersite.com)

## 📋 Sobre o Projeto

Uma solução completa para automatização de atendimento via WhatsApp, desenvolvida com tecnologias modernas e IA avançada. O sistema permite criar chatbots inteligentes com interface administrativa web para gerenciamento completo.

### ✨ Principais Funcionalidades

- 🎯 **Painel Administrativo Web** - Interface moderna e responsiva
- 🤖 **IA Avançada** - Powered by DeepSeek API
- 📱 **Integração WhatsApp** - Bot automatizado com QR Code
- 💾 **Base de Conhecimento** - Sistema de perguntas e respostas
- 🔧 **Configuração Flexível** - Prompts personalizáveis
- 📊 **Monitoramento** - Logs e histórico de conversas
- 🔐 **Sistema de Login** - Acesso protegido ao painel

## 🏗️ Arquitetura do Sistema

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   WhatsApp Bot  │
│   (React)       │◄──►│   (FastAPI)     │◄──►│   (Node.js)     │
│                 │    │                 │    │                 │
│ • Painel Admin  │    │ • API REST      │    │ • whatsapp-web  │
│ • Configurações │    │ • IA Engine     │    │ • QR Code       │
│ • Chat Teste    │    │ • Base Dados    │    │ • Auto Reply    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Tecnologias Utilizadas

### Backend
- **FastAPI** - Framework web moderno e rápido
- **LlamaIndex** - Framework para aplicações LLM
- **DeepSeek API** - Modelo de IA conversacional
- **Pandas** - Manipulação e análise de dados
- **Python-dotenv** - Gerenciamento de variáveis de ambiente

### Frontend
- **React 18** - Biblioteca para interfaces de usuário
- **TypeScript** - Superset tipado do JavaScript
- **Tailwind CSS** - Framework CSS utilitário
- **Vite** - Build tool moderna e rápida
- **Lucide React** - Ícones modernos

### WhatsApp Bot
- **whatsapp-web.js** - Biblioteca para integração WhatsApp
- **Puppeteer** - Automação do navegador
- **Express.js** - Framework web para Node.js
- **QRCode** - Geração de códigos QR

## 📦 Instalação e Configuração

### Pré-requisitos
- Node.js 18+
- Python 3.8+
- Conta DeepSeek API

### 1. Clone o Repositório
```bash
git clone https://github.com/seu-usuario/chatbot-ai-system.git
cd chatbot-ai-system
```

### 2. Configuração do Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Configure suas variáveis de ambiente no .env
```

### 3. Configuração do Frontend
```bash
cd frontend
npm install
npm run build
```

### 4. Configuração do Bot WhatsApp
```bash
cd bot
npm install
```

### 5. Variáveis de Ambiente
Crie o arquivo `.env` no backend com:
```env
DEEPSEEK_API_KEY=sua_chave_deepseek_aqui
OPENAI_API_KEY=sua_chave_backup_opcional
```

## 🎮 Como Usar

### 1. Iniciar o Backend
```bash
cd backend
python main.py
# Servidor rodando em http://localhost:8000
```

### 2. Iniciar o Frontend (Desenvolvimento)
```bash
cd frontend
npm run dev
# Interface em http://localhost:5173
```

### 3. Iniciar o Bot WhatsApp
```bash
cd bot
npm start
# Bot WhatsApp em http://localhost:8001
```

### 4. Acessar o Painel
- **URL:** http://localhost:5173
- **Email:** admin@admin.com
- **Senha:** admin123

## 🔧 Configuração do WhatsApp

1. Acesse a aba "Configurar WhatsApp" no painel
2. Clique em "Gerar QR Code"
3. Escaneie o código com seu WhatsApp
4. Aguarde a conexão ser estabelecida
5. Teste enviando uma mensagem para o número conectado

## 📱 Funcionalidades do Painel

### Prompt do Assistente
- Configure a personalidade do bot
- Defina instruções específicas
- Ajuste o tom de resposta
- Salve configurações em tempo real

### Configuração WhatsApp
- Visualize status da conexão
- Gere novos QR codes
- Monitore logs em tempo real
- Execute logout/reset quando necessário

### Teste do Agente
- Chat integrado para testes
- Simule conversas reais
- Valide respostas da IA
- Debug em tempo real

## 🚀 Deploy em Produção

### Backend (Railway)
1. Conecte o repositório ao Railway
2. Configure as variáveis de ambiente
3. Deploy automático do backend

### Frontend (Hostinger/Netlify)
```bash
cd frontend
npm run build
# Upload da pasta dist/ para seu servidor
```

### Bot WhatsApp (Railway/Heroku)
1. Configure as variáveis de ambiente
2. Deploy da pasta bot/
3. Mantenha o serviço sempre ativo

## 📊 Estrutura de Arquivos

```
chatbot-ai-system/
├── backend/                 # API FastAPI
│   ├── data/               # Base de conhecimento
│   ├── main.py            # Servidor principal
│   ├── qa_engine.py       # Engine de IA
│   └── requirements.txt   # Dependências Python
├── frontend/               # Interface React
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   └── App.tsx       # App principal
│   └── package.json      # Dependências Node
├── bot/                   # Bot WhatsApp
│   ├── index.js          # Servidor do bot
│   └── package.json      # Dependências Node
└── docs/                 # Documentação
```

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Desenvolvedor**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Perfil](https://linkedin.com/in/seu-perfil)
- Email: seu.email@exemplo.com

## 🙏 Agradecimentos

- [DeepSeek](https://deepseek.com/) pela API de IA
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) pela integração WhatsApp
- [FastAPI](https://fastapi.tiangolo.com/) pelo framework backend
- [React](https://reactjs.org/) pela biblioteca frontend

---

⭐ **Se este projeto foi útil para você, considere dar uma estrela!**