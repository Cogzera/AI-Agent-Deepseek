# 🤝 Guia de Contribuição

Obrigado por considerar contribuir com este projeto! Este documento fornece diretrizes para contribuições.

## 📋 Código de Conduta

### Nossos Compromissos

- Manter um ambiente acolhedor e inclusivo
- Respeitar diferentes pontos de vista e experiências
- Aceitar críticas construtivas graciosamente
- Focar no que é melhor para a comunidade

### Comportamentos Esperados

- ✅ Usar linguagem acolhedora e inclusiva
- ✅ Respeitar diferentes pontos de vista
- ✅ Aceitar críticas construtivas
- ✅ Mostrar empatia com outros membros

### Comportamentos Inaceitáveis

- ❌ Linguagem ou imagens sexualizadas
- ❌ Trolling, comentários insultuosos
- ❌ Assédio público ou privado
- ❌ Publicar informações privadas de outros

## 🚀 Como Contribuir

### 1. Reportar Bugs

Antes de reportar um bug:
- Verifique se já não foi reportado
- Use a versão mais recente
- Teste em ambiente limpo

**Template para Bug Report:**
```markdown
**Descrição do Bug**
Descrição clara e concisa do problema.

**Passos para Reproduzir**
1. Vá para '...'
2. Clique em '...'
3. Role até '...'
4. Veja o erro

**Comportamento Esperado**
O que deveria acontecer.

**Screenshots**
Se aplicável, adicione screenshots.

**Ambiente:**
- OS: [ex: Windows 10]
- Browser: [ex: Chrome 91]
- Versão: [ex: 1.0.0]
```

### 2. Sugerir Melhorias

**Template para Feature Request:**
```markdown
**Sua sugestão está relacionada a um problema?**
Descrição clara do problema.

**Descreva a solução que você gostaria**
Descrição clara e concisa da solução.

**Descreva alternativas consideradas**
Outras soluções ou recursos considerados.

**Contexto adicional**
Qualquer outro contexto sobre a sugestão.
```

### 3. Contribuir com Código

#### Configuração do Ambiente

1. **Fork o repositório**
   ```bash
   # Clone seu fork
   git clone https://github.com/seu-usuario/chatbot-ai-system.git
   cd chatbot-ai-system
   ```

2. **Configure o upstream**
   ```bash
   git remote add upstream https://github.com/original-usuario/agente-muzza.git
   ```

3. **Instale dependências**
   ```bash
   # Backend
   cd backend
   pip install -r requirements.txt
   
   # Frontend
   cd ../frontend
   npm install
   
   # Bot
   cd ../bot
   npm install
   ```

#### Fluxo de Desenvolvimento

1. **Crie uma branch**
   ```bash
   git checkout -b feature/nova-funcionalidade
   # ou
   git checkout -b fix/correcao-bug
   ```

2. **Faça suas alterações**
   - Siga os padrões de código
   - Adicione testes se necessário
   - Atualize documentação

3. **Teste suas alterações**
   ```bash
   # Backend
   python -m pytest
   
   # Frontend
   npm run test
   npm run lint
   
   # Bot
   npm test
   ```

4. **Commit suas alterações**
   ```bash
   git add .
   git commit -m "feat: adiciona nova funcionalidade X"
   ```

5. **Push para seu fork**
   ```bash
   git push origin feature/nova-funcionalidade
   ```

6. **Abra um Pull Request**

## 📝 Padrões de Código

### Python (Backend)

```python
# Use type hints
def process_message(message: str, user_id: int) -> dict:
    """
    Processa mensagem do usuário.
    
    Args:
        message: Mensagem do usuário
        user_id: ID do usuário
        
    Returns:
        Resposta processada
    """
    return {"response": "processed"}

# Use docstrings
# Siga PEP 8
# Use nomes descritivos
```

### TypeScript (Frontend)

```typescript
// Use interfaces para tipos
interface User {
  id: number;
  name: string;
  email: string;
}

// Use arrow functions
const processUser = (user: User): string => {
  return `Hello, ${user.name}!`;
};

// Use const/let, não var
// Prefira async/await sobre Promises
```

### JavaScript (Bot)

```javascript
// Use const/let
const processMessage = async (message) => {
  try {
    // Lógica aqui
    return result;
  } catch (error) {
    console.error('Erro:', error);
    throw error;
  }
};

// Sempre trate erros
// Use async/await
// Comente código complexo
```

## 🧪 Testes

### Backend (Python)
```bash
# Executar todos os testes
python -m pytest

# Executar com coverage
python -m pytest --cov=.

# Executar testes específicos
python -m pytest tests/test_qa_engine.py
```

### Frontend (React)
```bash
# Executar testes
npm test

# Executar com coverage
npm run test:coverage

# Executar em modo watch
npm run test:watch
```

### Bot (Node.js)
```bash
# Executar testes
npm test

# Executar com coverage
npm run test:coverage
```

## 📚 Documentação

### Atualizando Docs

- Mantenha README.md atualizado
- Documente novas APIs em `docs/API.md`
- Adicione exemplos de uso
- Atualize guias de instalação se necessário

### Comentários no Código

```python
# ✅ Bom
def calculate_response_time(start_time: float) -> float:
    """Calcula tempo de resposta em segundos."""
    return time.time() - start_time

# ❌ Ruim
def calc(t):  # calcula tempo
    return time.time() - t
```

## 🔄 Processo de Review

### Checklist do PR

- [ ] Código segue padrões estabelecidos
- [ ] Testes passam
- [ ] Documentação atualizada
- [ ] Sem conflitos de merge
- [ ] Descrição clara do PR

### O que Esperamos

1. **Descrição Clara**
   - O que foi alterado
   - Por que foi alterado
   - Como testar

2. **Commits Organizados**
   - Commits atômicos
   - Mensagens descritivas
   - Histórico limpo

3. **Testes Adequados**
   - Cobertura de código
   - Casos de teste relevantes
   - Testes passando

## 🏷️ Convenções de Commit

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```
tipo(escopo): descrição

feat(backend): adiciona endpoint para configuração de prompt
fix(frontend): corrige bug no login
docs(readme): atualiza instruções de instalação
style(bot): formata código seguindo padrões
refactor(api): reorganiza estrutura de rotas
test(engine): adiciona testes para qa_engine
chore(deps): atualiza dependências
```

### Tipos de Commit

- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `style`: Formatação (não afeta lógica)
- `refactor`: Refatoração de código
- `test`: Adiciona/modifica testes
- `chore`: Tarefas de manutenção

## 🎯 Prioridades de Desenvolvimento

### Alta Prioridade
- Correções de segurança
- Bugs críticos
- Performance

### Média Prioridade
- Novas funcionalidades
- Melhorias de UX
- Documentação

### Baixa Prioridade
- Refatorações
- Otimizações menores
- Recursos experimentais

## 📞 Comunicação

### Canais

- **Issues**: Para bugs e sugestões
- **Discussions**: Para perguntas gerais
- **Email**: Para questões sensíveis

### Respondemos

- Issues: 24-48 horas
- PRs: 2-5 dias úteis
- Discussions: 1-3 dias

## 🎉 Reconhecimento

Contribuidores são reconhecidos:

- Lista de contribuidores no README
- Menção em releases
- Badge de contribuidor

## ❓ Dúvidas

Não hesite em:
- Abrir uma issue com dúvidas
- Participar das discussions
- Entrar em contato por email

---

**Obrigado por contribuir! 🚀**