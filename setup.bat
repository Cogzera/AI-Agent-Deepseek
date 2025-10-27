@echo off
setlocal enabledelayedexpansion

REM 🚀 Sistema de Chatbot - Script de Setup Automático para Windows
REM Este script configura todo o ambiente de desenvolvimento no Windows

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                 🤖 SISTEMA DE CHATBOT                     ║
echo ║              Setup Automático do Ambiente                   ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [INFO] Verificando pré-requisitos...

REM Verificar Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js não encontrado. Instale Node.js 18+ antes de continuar.
    pause
    exit /b 1
)

for /f "tokens=1 delims=v" %%i in ('node --version') do set NODE_VERSION=%%i
echo [SUCCESS] Node.js %NODE_VERSION% ✓

REM Verificar Python
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python não encontrado. Instale Python 3.8+ antes de continuar.
    pause
    exit /b 1
)

for /f "tokens=2" %%i in ('python --version') do set PYTHON_VERSION=%%i
echo [SUCCESS] Python %PYTHON_VERSION% ✓

REM Verificar Git
git --version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] Git não encontrado. Recomendado para controle de versão.
) else (
    for /f "tokens=3" %%i in ('git --version') do set GIT_VERSION=%%i
    echo [SUCCESS] Git !GIT_VERSION! ✓
)

REM Configurar Backend
echo.
echo [INFO] Configurando Backend (Python/FastAPI)...

cd backend

REM Criar ambiente virtual se não existir
if not exist "venv" (
    echo [INFO] Criando ambiente virtual Python...
    python -m venv venv
)

REM Ativar ambiente virtual
echo [INFO] Ativando ambiente virtual...
call venv\Scripts\activate.bat

REM Instalar dependências
echo [INFO] Instalando dependências Python...
python -m pip install --upgrade pip
pip install -r requirements.txt

REM Configurar .env se não existir
if not exist ".env" (
    echo [INFO] Criando arquivo .env do backend...
    copy .env.example .env
    echo [WARNING] Configure suas API keys no arquivo backend\.env
)

echo [SUCCESS] Backend configurado ✓

cd ..

REM Configurar Frontend
echo.
echo [INFO] Configurando Frontend (React/TypeScript)...

cd frontend

REM Instalar dependências
echo [INFO] Instalando dependências Node.js do frontend...
npm install

echo [SUCCESS] Frontend configurado ✓

cd ..

REM Configurar Bot
echo.
echo [INFO] Configurando Bot WhatsApp (Node.js)...

cd bot

REM Instalar dependências
echo [INFO] Instalando dependências Node.js do bot...
npm install

REM Configurar .env se não existir
if not exist ".env" (
    echo [INFO] Criando arquivo .env do bot...
    echo BACKEND_URL=http://localhost:8000 > .env
    echo PORT=8001 >> .env
)

echo [SUCCESS] Bot configurado ✓

cd ..

REM Configurar arquivo .env global se não existir
if not exist ".env" (
    echo [INFO] Criando arquivo .env global...
    copy .env.example .env
)

REM Instalar dependências globais
echo [INFO] Instalando dependências globais...
npm install

REM Verificar se Docker está disponível
docker --version >nul 2>&1
if errorlevel 1 (
    echo [WARNING] Docker não encontrado. Instale para usar containers.
) else (
    echo [SUCCESS] Docker disponível ✓
    docker-compose --version >nul 2>&1
    if errorlevel 1 (
        echo [WARNING] Docker Compose não encontrado. Instale para usar containers.
    ) else (
        echo [SUCCESS] Docker Compose disponível ✓
    )
)

REM Resumo final
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    ✅ SETUP CONCLUÍDO!                      ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo 📋 Próximos passos:
echo 1. Configure suas API keys nos arquivos .env
echo 2. Inicie o desenvolvimento:
echo.
echo    # Iniciar todos os serviços
echo    npm run dev
echo.
echo    # Ou iniciar individualmente:
echo    npm run dev:backend    # Backend em http://localhost:8000
echo    npm run dev:frontend   # Frontend em http://localhost:5173
echo    npm run dev:bot        # Bot em http://localhost:8001
echo.
echo    # Com Docker:
echo    docker-compose up -d
echo.

echo 🔑 Credenciais padrão:
echo    Email: admin@muzza.com
echo    Senha: muzza123
echo.

echo 📚 Documentação:
echo    README.md          - Visão geral do projeto
echo    docs\INSTALLATION.md - Guia detalhado de instalação
echo    docs\API.md        - Referência da API
echo    CONTRIBUTING.md    - Guia de contribuição
echo.

echo 🆘 Precisa de ajuda?
echo    - Leia a documentação em .\docs\
echo    - Abra uma issue no GitHub
echo    - Verifique os logs em caso de erro
echo.

echo [SUCCESS] Ambiente pronto para desenvolvimento! 🚀
echo.
pause