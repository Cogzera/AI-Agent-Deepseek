#!/bin/bash

# 🚀 Sistema de Chatbot - Script de Setup Automático
# Este script configura todo o ambiente de desenvolvimento

set -e  # Parar em caso de erro

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para imprimir mensagens coloridas
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Banner
echo -e "${BLUE}"
echo "╔══════════════════════════════════════════════════════════════╗"
echo "║                 🤖 SISTEMA DE CHATBOT                     ║"
echo "║              Setup Automático do Ambiente                   ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Verificar pré-requisitos
print_status "Verificando pré-requisitos..."

# Verificar Node.js
if ! command -v node &> /dev/null; then
    print_error "Node.js não encontrado. Instale Node.js 18+ antes de continuar."
    exit 1
fi

NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js versão 18+ é necessária. Versão atual: $(node --version)"
    exit 1
fi

print_success "Node.js $(node --version) ✓"

# Verificar Python
if ! command -v python3 &> /dev/null && ! command -v python &> /dev/null; then
    print_error "Python não encontrado. Instale Python 3.8+ antes de continuar."
    exit 1
fi

PYTHON_CMD="python3"
if ! command -v python3 &> /dev/null; then
    PYTHON_CMD="python"
fi

PYTHON_VERSION=$($PYTHON_CMD --version 2>&1 | cut -d' ' -f2 | cut -d'.' -f1,2)
if ! $PYTHON_CMD -c "import sys; exit(0 if sys.version_info >= (3, 8) else 1)" 2>/dev/null; then
    print_error "Python 3.8+ é necessário. Versão atual: $($PYTHON_CMD --version)"
    exit 1
fi

print_success "Python $($PYTHON_CMD --version | cut -d' ' -f2) ✓"

# Verificar Git
if ! command -v git &> /dev/null; then
    print_warning "Git não encontrado. Recomendado para controle de versão."
else
    print_success "Git $(git --version | cut -d' ' -f3) ✓"
fi

# Configurar Backend
print_status "Configurando Backend (Python/FastAPI)..."

cd backend

# Criar ambiente virtual se não existir
if [ ! -d "venv" ]; then
    print_status "Criando ambiente virtual Python..."
    $PYTHON_CMD -m venv venv
fi

# Ativar ambiente virtual
print_status "Ativando ambiente virtual..."
source venv/bin/activate 2>/dev/null || source venv/Scripts/activate 2>/dev/null || {
    print_error "Não foi possível ativar o ambiente virtual"
    exit 1
}

# Instalar dependências
print_status "Instalando dependências Python..."
pip install --upgrade pip
pip install -r requirements.txt

# Configurar .env se não existir
if [ ! -f ".env" ]; then
    print_status "Criando arquivo .env do backend..."
    cp .env.example .env
    print_warning "Configure suas API keys no arquivo backend/.env"
fi

print_success "Backend configurado ✓"

cd ..

# Configurar Frontend
print_status "Configurando Frontend (React/TypeScript)..."

cd frontend

# Instalar dependências
print_status "Instalando dependências Node.js do frontend..."
npm install

print_success "Frontend configurado ✓"

cd ..

# Configurar Bot
print_status "Configurando Bot WhatsApp (Node.js)..."

cd bot

# Instalar dependências
print_status "Instalando dependências Node.js do bot..."
npm install

# Configurar .env se não existir
if [ ! -f ".env" ]; then
    print_status "Criando arquivo .env do bot..."
    echo "BACKEND_URL=http://localhost:8000" > .env
    echo "PORT=8001" >> .env
fi

print_success "Bot configurado ✓"

cd ..

# Configurar arquivo .env global se não existir
if [ ! -f ".env" ]; then
    print_status "Criando arquivo .env global..."
    cp .env.example .env
fi

# Instalar dependências globais
print_status "Instalando dependências globais..."
npm install

# Verificar se Docker está disponível
if command -v docker &> /dev/null; then
    print_success "Docker disponível ✓"
    if command -v docker-compose &> /dev/null; then
        print_success "Docker Compose disponível ✓"
    else
        print_warning "Docker Compose não encontrado. Instale para usar containers."
    fi
else
    print_warning "Docker não encontrado. Instale para usar containers."
fi

# Resumo final
echo -e "\n${GREEN}╔══════════════════════════════════════════════════════════════╗"
echo "║                    ✅ SETUP CONCLUÍDO!                      ║"
echo "╚══════════════════════════════════════════════════════════════╝${NC}"

echo -e "\n${BLUE}📋 Próximos passos:${NC}"
echo "1. Configure suas API keys nos arquivos .env"
echo "2. Inicie o desenvolvimento:"
echo ""
echo -e "   ${YELLOW}# Iniciar todos os serviços${NC}"
echo "   npm run dev"
echo ""
echo -e "   ${YELLOW}# Ou iniciar individualmente:${NC}"
echo "   npm run dev:backend    # Backend em http://localhost:8000"
echo "   npm run dev:frontend   # Frontend em http://localhost:5173"
echo "   npm run dev:bot        # Bot em http://localhost:8001"
echo ""
echo -e "   ${YELLOW}# Com Docker:${NC}"
echo "   docker-compose up -d"
echo ""

echo -e "${BLUE}🔑 Credenciais padrão:${NC}"
echo "   Email: admin@muzza.com"
echo "   Senha: muzza123"
echo ""

echo -e "${BLUE}📚 Documentação:${NC}"
echo "   README.md          - Visão geral do projeto"
echo "   docs/INSTALLATION.md - Guia detalhado de instalação"
echo "   docs/API.md        - Referência da API"
echo "   CONTRIBUTING.md    - Guia de contribuição"
echo ""

echo -e "${BLUE}🆘 Precisa de ajuda?${NC}"
echo "   - Leia a documentação em ./docs/"
echo "   - Abra uma issue no GitHub"
echo "   - Verifique os logs em caso de erro"
echo ""

print_success "Ambiente pronto para desenvolvimento! 🚀"