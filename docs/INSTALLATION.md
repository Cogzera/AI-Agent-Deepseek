# 📦 Guia de Instalação Completo

Este guia detalha o processo de instalação e configuração do Agente Muzza em diferentes ambientes.

## 🔧 Pré-requisitos

### Software Necessário
- **Node.js** 18.0.0 ou superior
- **Python** 3.8 ou superior
- **Git** para controle de versão
- **Conta DeepSeek** para API de IA

### Verificar Instalações
```bash
node --version    # v18.0.0+
python --version  # Python 3.8+
git --version     # git version 2.x+
```

## 🚀 Instalação Local (Desenvolvimento)

### 1. Clonar o Repositório
```bash
git clone https://github.com/seu-usuario/agente-muzza.git
cd agente-muzza
```

### 2. Configurar Backend
```bash
cd backend

# Instalar dependências Python
pip install -r requirements.txt

# Copiar arquivo de ambiente
cp .env.example .env

# Editar variáveis de ambiente
# Adicione sua chave DeepSeek no arquivo .env
```

### 3. Configurar Frontend
```bash
cd ../frontend

# Instalar dependências Node.js
npm install

# Para desenvolvimento
npm run dev

# Para produção
npm run build
```

### 4. Configurar Bot WhatsApp
```bash
cd ../bot

# Instalar dependências
npm install

# Iniciar bot
npm start
```

## 🌐 Deploy em Produção

### Backend - Railway

1. **Criar conta no Railway**
   - Acesse [railway.app](https://railway.app)
   - Conecte sua conta GitHub

2. **Deploy do Backend**
   ```bash
   # No diretório backend/
   railway login
   railway init
   railway add
   ```

3. **Configurar Variáveis**
   - No painel Railway, adicione:
   ```
   DEEPSEEK_API_KEY=sua_chave_aqui
   PORT=8000
   ```

### Frontend - Hostinger/Netlify

1. **Build do Frontend**
   ```bash
   cd frontend
   npm run build
   ```

2. **Upload para Servidor**
   - Faça upload da pasta `dist/` para seu servidor
   - Configure domínio personalizado se necessário

### Bot WhatsApp - Railway/Heroku

1. **Deploy do Bot**
   ```bash
   cd bot
   # Configure variáveis de ambiente
   # Deploy para plataforma escolhida
   ```

## ⚙️ Configuração de Variáveis

### Backend (.env)
```env
# API Keys
DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx  # Opcional

# Configurações do Servidor
PORT=8000
HOST=0.0.0.0

# URLs (para produção)
FRONTEND_URL=https://seu-dominio.com
BOT_URL=https://seu-bot.railway.app
```

### Bot (.env)
```env
# Backend URL
BACKEND_URL=https://seu-backend.railway.app

# Configurações do Bot
PORT=8001
NODE_ENV=production
```

## 🔍 Verificação da Instalação

### 1. Testar Backend
```bash
curl http://localhost:8000/
# Resposta esperada: {"status": "ok", "message": "Santuário Vagafogo Backend funcionando"}
```

### 2. Testar Frontend
- Acesse http://localhost:5173
- Faça login com: admin@muzza.com / muzza123

### 3. Testar Bot WhatsApp
- Acesse http://localhost:8001/api/whatsapp/status
- Verifique se o status está "ok"

## 🐛 Solução de Problemas

### Erro: "Module not found"
```bash
# Backend
pip install --upgrade pip
pip install -r requirements.txt

# Frontend/Bot
rm -rf node_modules package-lock.json
npm install
```

### Erro: "Port already in use"
```bash
# Verificar processos na porta
netstat -ano | findstr :8000
# Matar processo se necessário
taskkill /PID <PID> /F
```

### Erro: "DeepSeek API Key invalid"
- Verifique se a chave está correta no arquivo .env
- Confirme se a conta DeepSeek está ativa
- Teste a chave em uma requisição manual

### WhatsApp não conecta
- Verifique se o Puppeteer está instalado corretamente
- Tente limpar o cache: `rm -rf .wwebjs_auth`
- Reinicie o bot e gere novo QR code

## 📱 Configuração Mobile

### Para testar no celular (mesma rede)
1. Descubra seu IP local:
   ```bash
   ipconfig  # Windows
   ifconfig  # Linux/Mac
   ```

2. Acesse pelo celular:
   - Frontend: `http://SEU_IP:5173`
   - Backend: `http://SEU_IP:8000`

## 🔒 Configurações de Segurança

### Produção
- Use HTTPS sempre
- Configure CORS adequadamente
- Use variáveis de ambiente para senhas
- Implemente rate limiting
- Configure firewall adequadamente

### Desenvolvimento
- Mantenha .env fora do Git
- Use senhas fortes para testes
- Monitore logs regularmente

## 📞 Suporte

Se encontrar problemas:
1. Verifique os logs do console
2. Consulte a documentação da API
3. Abra uma issue no GitHub
4. Entre em contato pelo email de suporte

---

**Próximos passos:** [Configuração Avançada](./CONFIGURATION.md) | [API Reference](./API.md)