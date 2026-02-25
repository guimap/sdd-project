## Context

A aplicação Markdown UI Viewer foi desenvolvida para visualizar estruturas de specs e changes em um interface intuitiva. O desafio agora é estender essa funcionalidade para incluir um sistema de monitoramento de tarefas que permite acompanhar progresso de implementação em tempo real.

Cada alteração (change) pode conter um arquivo `tasks.md` com estrutura de checkboxes que indica status de implementação. Esses dados são críticos para:
- Monitorar progresso de qualquer change sendo implementado
- Identificar gargalos e tarefas pendentes rapidamente
- Fornecer visibilidade do status sem sair da UI

O desafio técnico principal é: extrapolar tarefas de múltiplos `tasks.md` (em different changes), parseá-las, agregá-las, e apresentá-las de forma útil com estatísticas de progresso.

## Goals / Non-Goals

**Goals:**
- Criar módulo backend (`TasksReader`) capaz de escanear e extrair tarefas de arquivos `tasks.md`
- Implementar API endpoint `/api/tasks` que retorna estrutura normalizada de todas as tarefas
- Criar nova abaSidebar "Tasks" que exibe painel centralizado de monitoramento
- Visualizar progresso com barras e porcentagens por change e por grupo
- Permitir filtrar tarefas por status (Todas / Completas / Pendentes)
- Integrar busca de tarefas com busca global existente
- Manter parser de checkboxes eficiente (cache de tasks.md como em specs)

**Non-Goals:**
- Não criar/editar tarefas da UI (leitura apenas)
- Não implementar système de notificações ou webhooks
- Não fazer sync automático com repositório externo
- Não diferenciar prioridades ou assignees (apenas status)
- Não implementar histórico de mudanças de status

## Decisions

### 1. Parser de Checkboxes - Regex vs Árvore de Sintaxe

**Decisão**: Usar Regex simples com lógica de contexto (grupos por seção) em vez de parser de AST

**Rationale**:
- Tasks.md tem formato muito estruturado e previsível: "## Grupo\n\n- [x/] 1.1 Tarefa"
- Regex é mais rápido e leve que AST parser
- Formato markdown é estable e não muda

**Alternativas consideradas**:
- AST parser: Overhead desnecessário, mais complexo
- Split por linhas com indexOf: Funciona mas menos robusto

### 2. Cache e Revalidação de Tasks

**Decisão**: Usar cache com timestamp em memória (similar ao MarkdownReader), revalid periodicamente

**Rationale**:
- Tasks.md é modificado com frequência durante desenvolvimento
- Não precisa atualização em tempo real, revalidação a cada 30s é suficiente
- Reduz I/O, melhora performance da API

**Implementação**:
```javascript
class TasksReader {
  constructor(specsPath, changesPath) {
    this.cache = {};
    this.cacheTimestamp = {};
    this.cacheValidityMs = 30000; // 30 segundos
  }
  
  isCacheValid(key) {
    return Date.now() - this.cacheTimestamp[key] < this.cacheValidityMs;
  }
}
```

### 3. Estrutura de Retorno da API

**Decisão**: Retornar array flat de tarefas com metadados agregados em stats separado

**Rationale**:
- Frontend pode filtrar/agrupar localmente sem múltiplas requisições
- Stats são calculados uma vez no backend, eficiente
- Flexibilidade para diferentes modos de visualização

**Formato**:
```json
{
  "tasks": [
    { "changeId": "change-1", "group": "1", "index": "1.1", "text": "Tarefa...", "completed": true, "groupName": "Setup" }
  ],
  "stats": {
    "total": 50,
    "completed": 30,
    "completion": 0.60,
    "byChange": { "change-1": { "total": 10, "completed": 8, "completion": 0.80 } },
    "byGroup": { "1": { "total": 5, "completed": 5 } }
  }
}
```

### 4. UI - Integração com Sidebar Existente

**Decisão**: Adicionar nova aba "Tasks" no Sidebar junto com "Specs" e "Changes"

**Rationale**:
- Mantém UI consistente e familiar
- Evita criar novo layout ou navegação
- Reutiliza componentes existentes (TabBar, Container)

**Alternativa rejeitada**: Modal flutuante ou painel separado (quebraria fluxo de navegação)

### 5. Renderização de Tarefas

**Decisão**: Componentes React especializados (TasksViewer, TaskProgress, TaskGroup) com CSS customizado

**Rationale**:
- Permite visualização rica com barras de progresso e animações
- Integração nativa com estado React da aplicação

## Risks / Trade-offs

| Risck | Mitigação |
|-------|-----------|
| Arquivo tasks.md pode ter formato inconsistente em diferentes changes | Parser é robusto com fallback de formato, com testes para variações |
| Cache de 30s pode mostrar dados desatualizados durante desenvolvimento ativo | Cache é apenas no servidor, cliente pode força refresh; TTL pode ser reduzido |
| Performance com muitas tarefas (1000+) | Paginação ou virtualização pode ser adicionada após testes; stats agregados são computados uma vez |
| Parser regex quebra se formato markdown mudar drasticamente | Validação e testes garantem compatibilidade; mudanças futuras consideram isso |

## Migration Plan

1. Implementar TasksReader.js no backend sem quebrar MarkdownReader
2. Adicionar rota `/api/tasks` ao Express (não afeta rotas existentes)
3. Adicionar componentes React (TasksViewer, TaskProgress) e estilos CSS
4. Sincronizar Sidebar para incluir aba Tasks (usar state existente para gerenciar aba ativa)
5. Deploy é backwards-compatible - changes antigas sem tasks.md funcionam (retorna array vazio)

**Rollback**: Se necessário, remover rota `/api/tasks` e ocultar aba Tasks (sem afetar funcionalidade anterior)

## Open Questions

- [ ] Qual deve ser a frequência de revalidação do cache? (proposta: 30s)
- [ ] Devemos suportar tarefas aninhadas/com indentação extra ou apenas 2 níveis (grupo/item)?
- [ ] Se um tasks.md não segue formato, devemos fazer log ou silenciosamente retornar vazio?
