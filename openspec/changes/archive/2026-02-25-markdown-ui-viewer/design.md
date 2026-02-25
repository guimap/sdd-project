## Context

A estrutura de especificações OpenSpec (`openspec/specs/` e `openspec/changes/`) contém documentação crítica em Markdown que descreve os requisitos e designs do sistema. Atualmente, essa documentação é acessada através de navegadores de arquivos ou editores de texto, sem contexto visual ou ferramentas de navegação específicas para a estrutura de specs.

Restrições:
- Stack tecnológico: Node.js, React 18, Express, TypeScript (opcional)
- Documentação em português
- Arquitetura spec-driven
- Deve integrar-se com a estrutura de diretórios existente sem modificações

## Goals / Non-Goals

**Goals:**
- Criar uma interface web responsiva para visualizar Markdown da estrutura openspec
- Implementar navegação intuitiva entre specs e changes
- Renderizar Markdown com qualidade visual adequada
- Servir conteúdo através de API REST bem estruturada
- Permitir leitura recursiva e automática da estrutura de diretórios

**Non-Goals:**
- Edição de Markdown ou specs (apenas leitura)
- Autenticação ou autorização de usuários
- Integração com sistema de controle de versão ou git hooks
- Versionamento ou histórico de alterações
- Deploy em produção (apenas desenvolvimento local)

## Decisions

### Decisão 1: Arquitetura com Backend (Express) + Frontend (React)
**Rationale**: Separar concerns entre lógica de leitura de arquivos e apresentação visual. Backend gerencia I/O de arquivos e lógica de navegação; frontend gerencia UI e interatividade.

**Alternativas consideradas**:
- SPA pura consumindo Node via electron: Menos portabilidade, maior overhead de empacotamento
- Next.js com SSR: Adiciona complexidade desnecessária para esta aplicação

### Decisão 2: API REST com endpoints específicos
**Rationale**: Endpoints bem definidos (`/api/files`, `/api/structure`, `/api/search`) permitem reutilização e facilita testes. Client pode fazer requisições granulares.

**Alternativas consideradas**:
- GraphQL: Over-engineering para esta escala; REST é mais simples
- WebSockets em tempo real: Não há necessidade de updates em tempo real

### Decisão 3: Markedjs ou Remark para parsing Markdown
**Rationale**: Marked é leve e rápido; Remark oferece mais extensibilidade. Começar com marked, migrar se necessário.

**Alternativas consideradas**:
- Markdown-it: Bom meio termo, deve ser considerado se marked não for suficiente

### Decisão 4: Highlight.js para syntax highlighting
**Rationale**: Independente de linguagem, suporte a múltiplas linguagens automaticamente, integração simples com marked.

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| **Performance**: Leitura recursiva de muitos arquivos pode ser lenta | Cache de estrutura de diretórios em memória, lazy loading de conteúdo |
| **Sincronização**: Arquivo pode ser modificado enquanto app está rodando | Implementar polling ou watcher para detectar mudanças; usar timestamps na API |
| **Encoding**: Arquivos markdown podem ter diferentes encodings | Usar encoding UTF-8 padrão; validar ao ler |
| **Segurança**: Path traversal attacks na API de leitura de arquivos | Validar e sanitizar todos os caminhos de arquivo, usar path.resolve() |

## Migration Plan

1. **Fase 1 - Backend**: Implementar estrutura Express, endpoints de leitura de arquivos
2. **Fase 2 - Frontend**: Criar interface React, componente de renderização
3. **Fase 3 - Integração**: Conectar frontend com backend, testes end-to-end
4. **Fase 4 - Refinamentos**: Otimizações de performance, melhorias de UX

Rollback: Remover diretório `openspec/changes/markdown-ui-viewer/` e dependências instaladas.

## Open Questions

- Qual é o tamanho esperado da estrutura de specs (número de arquivos, tamanho total)?
- Há necessidade de suporte a búsca full-text ou apenas navegação?
- A aplicação será usada offline ou sempre online?
