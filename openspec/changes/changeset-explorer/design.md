## Contexto

A aplicação Markdown UI Viewer exibe estruturas de specs e changes sob forma de árvore de arquivos. Porém, o padrão OpenSpec (que define o workflow do projeto) não está sendo explorado: cada change contém um `proposal.md` rico em contexto (WHY e WHAT CHANGES), além de `specs/` com arquivos de delta(ADDED/MODIFIED/REMOVED requirements). Esses artefatos são valiosos para entender a evolução do projeto, mas estão ocultos na visualização de árvore.

O desafio é extrair e apresentar esse contexto de forma legível, criando uma "visão de histórico" que complementa a visão de arquivos existente.

## Goals / Non-Goals

**Goals:**
- Exibir cada change como um card com metadata (nome, status, resumo do proposal)
- Permitir expandir uma change para ver seus delta specs
- Renderizar delta specs com destaque visual das seções ADDED/MODIFIED/REMOVED
- Fornecer uma nova visão ("Histórico") dentro da aba Changes
- Manter a visualização de arquivos existente (não remover, apenas adicionar nova visão)

**Non-Goals:**
- Não editar/criar changes da UI (leitura apenas)
- Não criar timeline visual complexa (apenas ordenação)
- Não sincronizar automaticamente com repositório
- Não suportar agrupamento por período/versão

## Decisões

### 1. Extração de Metadata do Proposal.md

**Decisão**: Usar regex/parsing simples em vez de AST, extratando título (primeiro `##`), primeira linha do "Why", contagem de tarefas

**Rationale**:
- Proposal.md é estruturado e previsível
- Reduz complexidade
- Metadata é suficiente (não precisa de conteúdo completo)

**Alternativas**: 
- Lazy load completo do proposal → overhead de requisições; regex é mais eficiente

### 2. Delta Specs - Renderização Especial

**Decisão**: Detectar headers `## ADDED Requirements`, `## MODIFIED Requirements`, `## REMOVED Requirements` e renderizar com cores de contexto

**Rationale**:
- Padrão OpenSpec é recorrente
- Destaque visual ajuda compreensão rápida
- Sem parsing AST, apenas CSS classes

**Implementação**:
```jsx
// MarkdownRenderer detecta headers de delta e aplica class
if (header.includes('ADDED')) className += ' delta-added'
if (header.includes('MODIFIED')) className += ' delta-modified'
if (header.includes('REMOVED')) className += ' delta-removed'
```

### 3. Nova Visão vs Substituição

**Decisão**: Adicionar nova aba "Histórico" dentro de Changes, mantendo aba "Arquivos" existente

**Rationale**:
- Não quebra fluxo existente
- Usuários podem escolher visão (files vs history)
- Facilita migração gradual

### 4. Cache de Metadata

**Decisão**: Usar cache em memória (similar ao TasksReader), TTL 1 minuto para metadata, full content lazy-loaded

**Rationale**:
- Metadata é leve, pode ser cacheada agressivamente
- Delta specs carregam on-demand (lazy)
- Performance adequada

## Risks / Trade-offs

| Risk | Mitigação |
|------|-----------|
| Proposal.md pode ter formato inconsistente | Parsing robusto com fallback; testes de variações |
| Muitas changes = UI lenta | Paginação/virtualização; lazy load de delta specs |
| Delta specs podem ser muito longos | Truncate com "Ver mais"; scroll interno |
| Metadata extraction falha silenciosamente | Log de erro; fallback para nome da change |

## Plano de Migração

1. Implementar endpoint `/api/changes` no backend sem quebrar rotas existentes
2. Adicionar componentes React (ChangesetBrowser, ChangesetDetails) à aba Changes
3. Adicionar visualização "Histórico" como nova sub-aba dentro de Changes
4. Deploy é totalmente backwards-compatible

**Rollback**: Se necessário, remover endpoint `/api/changes` e ocultar subaba "Histórico"

## Questionamentos Abertos

- [ ] Quantas changes esperamos listar? (proposta: paginação a cada 10)
- [ ] Delta specs devem ser expandidos por padrão ou collapsed?
- [ ] Devemos mostrar timeline visual ou apenas lista vertical?
- [ ] Como indicar o status de uma change (em progresso vs concluída)?
