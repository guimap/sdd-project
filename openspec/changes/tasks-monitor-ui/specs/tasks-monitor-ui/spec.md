# Specification: Tasks Monitor UI

## Overview
Componente React que exibe painel unificado de monitoramento de tarefas com visualização hierarchal por change e grupo, filtros de status, e integração com busca global.

## ADDED Requirements

### Requirement: Renderização de aba "Tasks" no Sidebar
A UI SHALL adicionar terceira aba "Tasks" no Sidebar junto com "Specs" e "Changes" existentes.

#### Scenario: Aba Tasks visível
- **WHEN** aplicação carrega
- **THEN** Sidebar exibe 3 abas: "Specs", "Changes", "Tasks"

#### Scenario: Alternância entre abas
- **WHEN** usuário clica em aba "Tasks"
- **THEN** conteúdo do Sidebar muda para visualização de tarefas

### Requirement: Listar tarefas agrupadas por change
O componente SHALL exibir tarefas organizadas hierarquicamente: Change > Grupo > Tarefa.

#### Scenario: Estrutura hierárquica
- **WHEN** aba "Tasks" é selecionada
- **THEN** exibe lista de changes, cada com submenu de grupos, cada com lista de tarefas

### Requirement: Exibir status completo/pendente visualmente
O componente SHALL render checkboxes ou ícones visuais indicando completion status de cada tarefa.

#### Scenario: Tarefa completa
- **WHEN** tarefa tem completed=true
- **THEN** exibe ícone de checkmark e texto com strike-through

#### Scenario: Tarefa pendente
- **WHEN** tarefa tem completed=false
- **THEN** exibe círculo vazio e texto normal

### Requirement: Filtro de tarefas por status
O componente SHALL prover controle de filtro para mostrar: Todas / Completas / Pendentes.

#### Scenario: Aplicar filtro "Completas"
- **WHEN** usuário seleciona filtro "Completas"
- **THEN** lista atualiza exibindo apenas tarefas com completed=true

#### Scenario: Remover filtro
- **WHEN** usuário seleciona filtro "Todas"
- **THEN** lista retorna ao estado completo

### Requirement: Exibir progression bar por change
O componente SHALL mostrar barra visual de progresso para cada change com porcentagem.

#### Scenario: Barra de progresso
- **WHEN** change "auth-module" tem 10 tarefas (8 completas)
- **THEN** exibe barra preenchida 80% com label "8/10"

### Requirement: Integração com busca global
O componente SHALL permitir buscar tarefas através da SearchBar existente.

#### Scenario: Buscar tarefa
- **WHEN** usuário digita "autenticação" na SearchBar em modo Tasks
- **THEN** lista filtra mostrando apenas tarefas contendo termo

### Requirement: Carregar dados via API /api/tasks
O componente SHALL chamar endpoint `/api/tasks` ao montar e exibir dados retornados.

#### Scenario: Carregamento inicial
- **WHEN** aba "Tasks" é ativada
- **THEN** componente chama GET `/api/tasks` e exibe resultados

### Requirement: Indicador de carregamento e erro
O componente SHALL exibir loading state durante requisição e mensagens de erro se falhar.

#### Scenario: Loading state
- **WHEN** requisição a `/api/tasks` está em progresso
- **THEN** exibe spinner ou skeleton loader

#### Scenario: Erro na API
- **WHEN** GET `/api/tasks` retorna erro
- **THEN** exibe mensagem de erro e botão "Retry"
