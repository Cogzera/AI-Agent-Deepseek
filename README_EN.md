# 🤖 Complete AI Chatbot System

> **Professional intelligent chatbot system with web admin panel and WhatsApp integration**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://www.python.org/downloads/)
[![React](https://img.shields.io/badge/React-18+-61DAFB.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688.svg)](https://fastapi.tiangolo.com/)

[🇧🇷 Versão em Português](./README.md) | [📖 Documentation](./docs/) | [🚀 Live Demo](https://lightgrey-lyrebird-872902.hostingersite.com)

## 📋 About the Project

A complete solution for WhatsApp customer service automation, built with modern technologies and advanced AI. The system allows creating intelligent chatbots with a web administrative interface for complete management.

### ✨ Key Features

- 🎯 **Web Admin Panel** - Modern and responsive interface
- 🤖 **Advanced AI** - Powered by DeepSeek API
- 📱 **WhatsApp Integration** - Automated bot with QR Code
- 💾 **Knowledge Base** - Question and answer system
- 🔧 **Flexible Configuration** - Customizable prompts
- 📊 **Monitoring** - Logs and conversation history
- 🔐 **Login System** - Protected access to panel

## 🏗️ System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   WhatsApp Bot  │
│   (React)       │◄──►│   (FastAPI)     │◄──►│   (Node.js)     │
│                 │    │                 │    │                 │
│ • Admin Panel   │    │ • REST API      │    │ • whatsapp-web  │
│ • Settings      │    │ • AI Engine     │    │ • QR Code       │
│ • Test Chat     │    │ • Database      │    │ • Auto Reply    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Technologies Used

### Backend
- **FastAPI** - Modern and fast web framework
- **LlamaIndex** - Framework for LLM applications
- **DeepSeek API** - Conversational AI model
- **Pandas** - Data manipulation and analysis
- **Python-dotenv** - Environment variables management

### Frontend
- **React 18** - User interface library
- **TypeScript** - Typed JavaScript superset
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Modern and fast build tool
- **Lucide React** - Modern icons

### WhatsApp Bot
- **whatsapp-web.js** - WhatsApp integration library
- **Puppeteer** - Browser automation
- **Express.js** - Web framework for Node.js
- **QRCode** - QR code generation

## 📦 Installation and Setup

### Prerequisites
- Node.js 18+
- Python 3.8+
- DeepSeek API account

### 1. Clone Repository
```bash
git clone https://github.com/your-username/chatbot-ai-system.git
cd chatbot-ai-system
```

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Configure your environment variables in .env
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run build
```

### 4. WhatsApp Bot Setup
```bash
cd bot
npm install
```

### 5. Environment Variables
Create `.env` file in backend with:
```env
DEEPSEEK_API_KEY=your_deepseek_key_here
OPENAI_API_KEY=your_optional_backup_key
```

## 🎮 How to Use

### 1. Start Backend
```bash
cd backend
python main.py
# Server running at http://localhost:8000
```

### 2. Start Frontend (Development)
```bash
cd frontend
npm run dev
# Interface at http://localhost:5173
```

### 3. Start WhatsApp Bot
```bash
cd bot
npm start
# WhatsApp bot at http://localhost:8001
```

### 4. Access Panel
- **URL:** http://localhost:5173
- **Email:** admin@admin.com
- **Password:** admin123

## 🔧 WhatsApp Configuration

1. Access "Configure WhatsApp" tab in panel
2. Click "Generate QR Code"
3. Scan code with your WhatsApp
4. Wait for connection to be established
5. Test by sending a message to connected number

## 📱 Panel Features

### Assistant Prompt
- Configure bot personality
- Define specific instructions
- Adjust response tone
- Save settings in real-time

### WhatsApp Configuration
- View connection status
- Generate new QR codes
- Monitor real-time logs
- Execute logout/reset when needed

### Agent Testing
- Integrated chat for testing
- Simulate real conversations
- Validate AI responses
- Real-time debugging

## 🚀 Production Deployment

### Backend (Railway)
1. Connect repository to Railway
2. Configure environment variables
3. Automatic backend deployment

### Frontend (Hostinger/Netlify)
```bash
cd frontend
npm run build
# Upload dist/ folder to your server
```

### WhatsApp Bot (Railway/Heroku)
1. Configure environment variables
2. Deploy bot/ folder
3. Keep service always active

## 📊 File Structure

```
chatbot-ai-system/
├── backend/                 # FastAPI API
│   ├── data/               # Knowledge base
│   ├── main.py            # Main server
│   ├── qa_engine.py       # AI engine
│   └── requirements.txt   # Python dependencies
├── frontend/               # React interface
│   ├── src/
│   │   ├── components/    # React components
│   │   └── App.tsx       # Main app
│   └── package.json      # Node dependencies
├── bot/                   # WhatsApp bot
│   ├── index.js          # Bot server
│   └── package.json      # Node dependencies
└── docs/                 # Documentation
```

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is under MIT license. See [LICENSE](LICENSE) file for more details.

## 👨💻 Author

**Developer**
- GitHub: [@your-username](https://github.com/your-username)
- LinkedIn: [Your Profile](https://linkedin.com/in/your-profile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [DeepSeek](https://deepseek.com/) for AI API
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) for WhatsApp integration
- [FastAPI](https://fastapi.tiangolo.com/) for backend framework
- [React](https://reactjs.org/) for frontend library

---

⭐ **If this project was useful to you, consider giving it a star!**