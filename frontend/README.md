# 🎨 Frontend - Sistema de Chatbot

> **Interface web moderna para gerenciamento do chatbot**

Painel administrativo construído com React, TypeScript e Tailwind CSS para controle completo do sistema de chatbot.

## ✨ Funcionalidades

- **Painel Administrativo** - Interface elegante e responsiva
- **Sistema de Login** - Autenticação segura
- **Configuração de Prompt** - Editor em tempo real
- **Configuração WhatsApp** - Gerenciamento de conexão e QR codes
- **Chat de Teste** - Interface para testar o bot
- **Design Responsivo** - Funciona em desktop e mobile
- **Animações Suaves** - Experiência de usuário moderna

## 🛠️ Tecnologias

- **React 18** - Biblioteca para interfaces de usuário
- **TypeScript** - Superset tipado do JavaScript
- **Tailwind CSS** - Framework CSS utilitário
- **Vite** - Build tool moderna e rápida
- **Lucide React** - Ícones modernos e consistentes
- **React Router** - Roteamento client-side

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Configuração
```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

## 🎯 Estrutura de Componentes

```
src/
├── components/
│   ├── Login.tsx              # Tela de login
│   ├── Navbar.tsx             # Navegação lateral
│   ├── PromptConfig.tsx       # Configuração do prompt
│   ├── WhatsappConfig.tsx     # Configuração WhatsApp
│   ├── ChatTesteAgente.tsx    # Chat de teste
│   ├── QaForms.tsx           # Formulários Q&A
│   └── QaTables.tsx          # Tabelas Q&A
├── App.tsx                    # Componente principal
├── main.tsx                   # Entry point
└── App.css                    # Estilos globais
```

## 🎨 Design System

### Cores Principais
- **Primary:** `#1790A7` (Azul Muzza)
- **Secondary:** `#000000` (Preto)
- **Background:** `#FFFFFF` (Branco)
- **Accent:** Gradientes personalizados

### Componentes de UI
- **Botões:** Gradientes com hover effects
- **Cards:** Sombras suaves e bordas arredondadas
- **Inputs:** Foco com cores da marca
- **Navegação:** Sidebar responsiva

### Animações
```css
/* Fade in */
.animate-fade-in {
  animation: fade-in 0.6s ease-out;
}

/* Slide up */
.animate-slide-up {
  animation: slide-up 0.8s ease-out 0.2s both;
}
```

## 🔐 Sistema de Autenticação

### Credenciais Padrão
- **Email:** `admin@muzza.com`
- **Senha:** `muzza123`

### Fluxo de Login
1. Validação no frontend
2. Armazenamento em localStorage
3. Redirecionamento para painel
4. Proteção de rotas

## 📱 Funcionalidades do Painel

### 1. Configuração de Prompt
- Editor de texto para personalização
- Preview em tempo real
- Salvamento automático
- Validação de entrada

### 2. Configuração WhatsApp
- Status de conexão em tempo real
- Geração de QR codes
- Logs de eventos
- Controles de logout/reset

### 3. Chat de Teste
- Interface de chat completa
- Teste de respostas da IA
- Histórico de conversas
- Debug em tempo real

## 🚀 Build e Deploy

### Build Local
```bash
npm run build
# Arquivos gerados em dist/
```

### Deploy Hostinger
1. Execute `npm run build`
2. Faça upload da pasta `dist/`
3. Configure domínio personalizado
4. Adicione arquivo `Naga.png` na raiz

### Deploy Netlify
```bash
# Build settings
Build command: npm run build
Publish directory: dist
```

### Deploy Vercel
```bash
npx vercel
# Siga as instruções
```

## 🔧 Configuração Avançada

### Variáveis de Ambiente
```env
# .env.local
VITE_API_URL=http://localhost:8000
VITE_BOT_URL=http://localhost:8001
```

### Customização do Tailwind
```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'muzza-blue': '#1790A7',
        'muzza-dark': '#000000'
      }
    }
  }
}
```

### Configuração do Vite
```js
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8000'
    }
  }
})
```

## 🧪 Testes

```bash
# Executar testes
npm test

# Testes com coverage
npm run test:coverage

# Testes em modo watch
npm run test:watch
```

## 📊 Performance

### Otimizações Implementadas
- **Code Splitting** - Carregamento sob demanda
- **Tree Shaking** - Remoção de código não usado
- **Asset Optimization** - Compressão de imagens
- **Lazy Loading** - Componentes carregados quando necessário

### Métricas Alvo
- **First Contentful Paint:** < 1.5s
- **Largest Contentful Paint:** < 2.5s
- **Cumulative Layout Shift:** < 0.1

## 🔍 Debugging

### React DevTools
- Instale a extensão do navegador
- Inspecione componentes e estado
- Profile de performance

### Console Logs
```typescript
// Desenvolvimento
if (import.meta.env.DEV) {
  console.log('Debug info:', data);
}
```

## 📱 Responsividade

### Breakpoints
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

### Componentes Adaptativos
- Sidebar colapsável em mobile
- Grid responsivo para cards
- Tipografia escalável

## 🤝 Contribuindo

Veja [CONTRIBUTING.md](../CONTRIBUTING.md) para diretrizes de contribuição.

### Padrões de Código
- Use TypeScript para type safety
- Siga convenções do ESLint
- Componentes funcionais com hooks
- Props tipadas com interfaces

---

**Parte do projeto [Sistema de Chatbot](../README.md)**