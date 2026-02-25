## Why

A aplicação Markdown UI Viewer atual exibe todos os arquivos markdown das estruturas `specs/` e `changes/`. Porém, os arquivos `tasks.md` dentro de cada change contêm informações críticas sobre o progresso de implementação (tarefas concluídas vs pendentes). Esses arquivos precisam de um modo de visualização dedicado que permite monitorar o status das tarefas em tempo real, com destaque visual para conclusão, dependências e progresso geral.

## What Changes

- **Nova aba "Tarefas"** na UI ao lado de "Specs" e "Changes" para exibir monitoramento centralizado de tarefas
- **Extração automática** de todos os `tasks.md` encontrados em cada change
- **Renderização especial** de tasks.md com:
  - Parseamento de checkboxes `- [x]` e `- [ ]`
  - Indicadores visuais de progresso (barra de progresso, porcentagem)
  - Agrupamento por seção/grupo (ex: "1. Setup", "2. Backend", etc)
  - Destaque de tarefas incompletas vs completas
  - Contador de tarefas por grupo
- **Filtro de status** na UI para mostrar Todas / Apenas Completas / Apenas Pendentes
- **Busca de tarefas** integrada com busca global
- **API endpoint** `/api/tasks` que retorna lista estruturada de todas as tarefas

## Capabilities

### New Capabilities

- `tasks-extraction`: Módulo backend que escaneia estrutura de changes e extrai todos os arquivos `tasks.md` com parsing de checkboxes e estrutura
- `tasks-api-endpoint`: Endpoint REST `/api/tasks` que retorna tarefas estruturadas por change e grupo, com metadados de progresso
- `tasks-monitor-ui`: Componente React que renderiza painel de monitoramento de tarefas com visualização de progresso, filtros, e search
- `task-progress-visualization`: Componente visual especializado para mostrar barra de progresso por change/grupo, com animações

### Modified Capabilities

- `markdown-reader`: Adicionar método `readTasks()` e hash de tasks para diferencial entre specs e tasks.md
- `file-server`: Adicionar rota `/api/tasks` que usa TasksReader para retornar estrutura de tarefas

## Impact

- **Backend**: Novo módulo TasksReader.js (~150 linhas), endpoint /api/tasks adicionado
- **Frontend**: Nova aba "Tasks" no Sidebar, componente TasksViewer, componente TaskProgress, estilos CSS task-specific
- **API**: Novo contrato: `GET /api/tasks` retorna `{ tasks: [{changeId, group, item, completed, description, index}], stats: {total, completed, completion} }`
- **Dependências**: Nenhuma nova dependência (usa apenas componentes existentes + regex para parsing)
- **Compatibilidade**: Totalmente backwards-compatible, não afeta funcionalidade existente de specs/changes
