## Context

A aplicação Markdown UI Viewer possui um painel lateral (Sidebar) com três abas: "Specs", "Changes" e "Tasks". Atualmente:
- Aba "Specs": Exibe FileTree em lista (arquivos expandíveis)
- Aba "Changes": Exibe ChangesetBrowser com lista à esquerda e detalhe à direita
- Aba "Tasks": Exibe TasksViewer em lista com agrupamento
- Problema: Quando há seleção dentro da aba, o conteúdo não expande para tela cheia, reduzindo legibilidade

A refatoração deve manter a estrutura de tabs mas melhorar o comportamento de visualização ao clicar em itens.

## Goals / Non-Goals

**Goals:**
- Exibir conteúdo selecionado em tela cheia (ocupando todo o painel do Sidebar)
- Implementar padrão consistente de navegação "voltar" em todos os componentes
- Manter estado de seleção ao navegar entre abas
- Melhorar UX sem alterar APIs backend

**Non-Goals:**
- Refatorar o layout geral da aplicação (é apenas melhoria no Sidebar)
- Adicionar novas funcionalidades de conteúdo
- Mudar estrutura de dados ou endpoints
- Implementar themes ou personalizações adicionais

## Decisions

### 1. Pattern de "Modo Lista vs Modo Detalhe"
**Decisão:** Cada componente (TasksViewer, ChangesetBrowser, FileTree) terá um estado local `viewMode` que alterna entre `'list'` e `'detail'`.

**Rationale:** Mantém componentes auto-contidos e simplifica refatoração. Cada componente gerencia seu próprio estado sem dependência de contexto global.

**Alternativas consideradas:**
- Usar contexto global (mais complexo, afeta múltiplos componentes)
- Usar URL params (mais overhead, não necessário para sidebar)

### 2. Componente Wrapper "FullWidthViewer"
**Decisão:** Criar componente reutilizável `FullWidthViewer` que encapsula a lógica de alternância entre lista/detalhe com botão "Voltar".

**Rationale:** Evita duplicação de código entre TasksViewer, ChangesetBrowser e FileTree. Garante padrão visual consistente.

**Código esperado:**
```jsx
<FullWidthViewer
  showDetail={Boolean}
  onBack={() => setShowDetail(false)}
  ListComponent={<Component />}
  DetailComponent={<Component />}
/>
```

### 3. CSS Classes para Modo Detalhe
**Decisão:** Usar CSS classes `--mode-list` e `--mode-detail` para controlar visibilidade e layout (display: none/block).

**Rationale:** Simples, sem overhead, reutiliza sistema CSS existente.

### 4. Breadcrumb de Navegação
**Decisão:** Exibir breadcrumb (e.g., "Changes > tasks-monitor-ui") no modo detalhe para orientação do usuário.

**Rationale:** Melhora UX em buscas profundas, facilita navegação.

## Risks / Trade-offs

**[Risk] Inconsistência entre componentes → Mitigation:**
- Usar wrapper comum `FullWidthViewer` força padrão
- Criar storybook ou exemplo visual de padronização

**[Risk] Performance com conteúdo grande → Mitigation:**
- Manter componentes lazy-loaded
- Usar React.memo no FullWidthViewer

**[Risk] State management complexity → Mitigation:**
- Manter estado local em cada componente (não global)
- Documentar padrão claramente

## Migration Plan

Não há breaking changes para usuários — é refatoração interna de UX.

**Passos de implementação:**
1. Criar componente `FullWidthViewer.jsx` wrapper
2. Refatorar `TasksViewer.jsx` para usar o wrapper (já funciona em modo detalhe, apenas formalizar)
3. Refatorar `ChangesetBrowser.jsx` para suportar modo lista/detalhe
4. Refatorar `FileTree.jsx` para suportar modo lista/detalhe (opcional, pode deixar apenas em lista)
5. Testar navegação entre abas e estados
6. Deploy sem breaking changes

## Open Questions

- FileTree deveria ter modo detalhe (exibir arquivo selecionado em tela cheia)?  
  → **Decisão proposta:** Sim, para consistência; adicionar visualizador de markdown quando arquivo selecionado
- Breadcrumb deve ser clicável para voltar múltiplos níveis?  
  → **Decisão proposta:** Não, apenas botão "Voltar" por simplicidade (pode adicionar depois)
