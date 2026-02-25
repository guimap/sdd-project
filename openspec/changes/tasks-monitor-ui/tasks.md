## 1. Setup e Preparação Backend

- [x] 1.1 Criar arquivo backend/src/tasksReader.js com classe TasksReader skeleton
- [x] 1.2 Implementar construtor TasksReader(specsPath, changesPath) com inicialização de cache
- [x] 1.3 Adicionar propriedade cacheValidityMs = 30000 para TTL de cache
- [x] 1.4 Adicionar inicialização de cache object vazio no construtor
- [x] 1.5 Adicionar método isCacheValid(key) para verificar expiração de cache

## 2. Backend - Parser de Markdown Tasks

- [x] 2.1 Implementar método readTasksFile(filePath) que lê arquivo tasks.md
- [x] 2.2 Adicionar regex para extrair padrão "## Grupo" (grupos/seções)
- [x] 2.3 Adicionar regex para extrair "- [x/] index. descrição" (tarefas)
- [x] 2.4 Implementar parseGroup() para extrair número e nome do grupo (ex: "1. Setup" → {num: "1", name: "Setup"})
- [x] 2.5 Implementar parseTask() para extrair checkbox status, index, descrição
- [x] 2.6 Adicionar tratamento de erro com try-catch, retornar array vazio se falhar
- [x] 2.7 Implementar trim e normalization de strings para robustez
- [x] 2.8 Testar parser com arquivo tasks.md existente (de markdown-ui-viewer)

## 3. Backend - Agregação e Stats

- [x] 3.1 Implementar método getAllTasks() que varre todas as changes
- [x] 3.2 Adicionar lógica de varredura: fs.readdirSync(changesPath) com filter .isDirectory()
- [x] 3.3 Para cada change, procurar tasks.md em todos os níveis (recursive)
- [x] 3.4 Implementar método computeStats(tasks) que retorna {total, completed, completion}
- [x] 3.5 Adicionar computeStatsByChange(allTasks) para agregação por change
- [x] 3.6 Implementar computeGroupStats(tasks) para agregação por grupo
- [x] 3.7 Implementar método readTasks(changeId) para leitura de change específico
- [x] 3.8 Adicionar cache.get/set com isCacheValid check

## 4. Backend - API Endpoint

- [x] 4.1 Importar TasksReader em server.js
- [x] 4.2 Instanciar tasksReader = new TasksReader(...) no servidor
- [x] 4.3 Criar rota GET /api/tasks que chama tasksReader.getAllTasks()
- [x] 4.4 Adicionar query parameter `status` com parsing (all/completed/pending)
- [x] 4.5 Implementar filtro de tarefas por status se parâmetro fornecido
- [x] 4.6 Adicionar query parameter `force=true` para bypass de cache
- [x] 4.7 Implementar response JSON estruturado: { tasks: [], stats: {...}, messages: [] }
- [x] 4.8 Adicionar tratamento de erro no endpoint com try-catch e status 500
- [x] 4.9 Testar endpoint com curl: curl http://localhost:5000/api/tasks | jq .

## 5. Frontend - Contexto e Estado

- [x] 5.1 Adicionar ao ApiContext.jsx estado para tarefas: tasks = [], statsTask = {}
- [x] 5.2 Implementar fetchTasks() em ApiContext que chama GET /api/tasks
- [x] 5.3 Adicionar loading state durante requisição: loadingTasks
- [x] 5.4 Implementar errorTasks no context para mensagens de erro
- [x] 5.5 Criar hook useTasks() similar a useApi() para acesso fácil
- [x] 5.6 Implementar auto-fetch de tarefas ao montar aplicação (em App.jsx ou Sidebar)

## 6. Frontend - Componente Sidebar com Tab Tasks

- [x] 6.1 Modificar Sidebar.jsx para adicionar terceira aba "Tasks"
- [x] 6.2 Adicionar TabBar com 3 opções: "Specs", "Changes", "Tasks"
- [x] 6.3 Implementar conditional rendering de conteúdo baseado em tab ativo
- [x] 6.4 Adicionar CSS para tab ativa/inativa no Sidebar.css
- [x] 6.5 Testar alternância entre abas

## 7. Frontend - Componente TasksViewer

- [x] 7.1 Criar frontend/src/components/TasksViewer.jsx arquivo novo
- [x] 7.2 Implementar estrutura de renderização: for each change → for each group → for each task
- [x] 7.3 Adicionar expansão/collapse de changes e grupos (similar ao FileTree)
- [x] 7.4 Implementar rendering de checklist: checkbox + texto de tarefa
- [x] 7.5 Adicionar estilo de completed tasks com strikethrough
- [x] 7.6 Implementar carregamento de ListadoTasks do context via useTasks()
- [x] 7.7 Adicionar loading indicator enquanto carrega tarefas
- [x] 7.8 Adicionar error boundary com ícone de erro e botão retry

## 8. Frontend - Componentes de Visualização

- [x] 8.1 Criar frontend/src/components/TaskProgress.jsx para barra de progresso
- [x] 8.2 Implementar ProgressBar que recebe {completed, total} como props
- [x] 8.3 Adicionar hover effect que exibe porcentagem em tooltip
- [x] 8.4 Implementar cor dinâmica: cinza <25%, amarelo 25-75%, verde >75%
- [x] 8.5 Criar frontend/src/components/TaskCheckbox.jsx para checkbox visual
- [x] 8.6 Implementar checkbox com ícone SVG ou emoji (checked/unchecked)
- [x] 8.7 Adicionar animação ao mudar de estado (opcional: scale-up)

## 9. Frontend - Filtro de Tarefas

- [x] 9.1 Criar componente TaskFilter.jsx com seletor de status
- [x] 9.2 Adicionar 3 opções: "Todasoras" / "Completas" / "Pendentes"
- [x] 9.3 Implementar callback onFilterChange que atualiza state
- [x] 9.4 Integrar filtro no TasksViewer para rerender lista
- [x] 9.5 Testar alternância de filtros

## 10. Frontend - Busca de Tarefas

- [x] 10.1 Estender SearchBar para buscar também em tasks quando em modo Tasks
- [x] 10.2 Modificar SearchBar.jsx para chamar api.search() com query
- [x] 10.3 Adicionar parsing de resultados de search que contêm tasks
- [x] 10.4 Atualizar filtro visual para highlight de resultados em TasksViewer
- [x] 10.5 Testar busca com termo que existe em tasks.md

## 11. Frontend - Estilos CSS

- [x] 11.1 Criar frontend/src/styles/TasksViewer.css com estilos de lista
- [x] 11.2 Adicionar estilos para expansão/collapse de change e grupo
- [x] 11.3 Criar frontend/src/styles/TaskProgress.css com estilos da barra
- [x] 11.4 Adicionar cores de tema (cinza, amarelo, verde) conforme progresso
- [x] 11.5 Implementar animações de mudança de barra (transition 0.3s)
- [x] 11.6 Criar frontend/src/styles/TaskCheckbox.css com estilo do checkbox
- [x] 11.7 Adicionar estilo de completed task (text-decoration: line-through)
- [x] 11.8 Testar estilos em desktop e mobile (768px breakpoint)

## 12. Integração e Testes

- [x] 12.1 Iniciar backend e testar GET /api/tasks com curl
- [x] 12.2 Verificar se cache TTL funciona (30s invalidation)
- [x] 12.3 Testar filtros com query params: ?status=completed, ?status=pending
- [x] 12.4 Iniciar frontend e verificar se aba "Tasks" aparece
- [x] 12.5 Verificar se tarefas carregam quando aba Tasks é selecionada
- [x] 12.6 Testar filtro de status na UI
- [x] 12.7 Testar expansão/collapse de changes e grupos
- [x] 12.8 Testar busca de tarefas através da SearchBar
- [x] 12.9 Testar responsividade em mobile (768px)
- [x] 12.10 Verificar console por erros ou warnings

## 13. Documentação

- [x] 13.1 Adicionar comentários em TasksReader.js explicando métodos principais
- [x] 13.2 Documentar endpoint /api/tasks no README.md do markdown-ui
- [x] 13.3 Adicionar exemplos de resposta da API no README
- [x] 13.4 Documentar query parameters (?status=, ?force=)
- [x] 13.5 Testar instruções de setup com npm install && npm run dev
