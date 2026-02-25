# Specification Delta: File Server Enhancement

## Overview
Estende o servidor Express com novo endpoint `/api/tasks` para servir dados de tarefas agregadas de todas as changes, usando tasks-extraction module.

## MODIFIED Requirements

### Requirement: Adicionar rota GET /api/tasks
O servidor EXPRESS SHALL expor novo endpoint `GET /api/tasks` que retorna estrutura JSON de tarefas de todas as changes.

#### Scenario: Endpoint /api/tasks
- **WHEN** cliente faz GET `http://localhost:5000/api/tasks`
- **THEN** servidor retorna status 200 com JSON estruturado

### Requirement: Agregação de múltiplas changes
O endpoint SHALL varrer todas as changes, extrair tasks.md de cada uma, e agregar em array único.

#### Scenario: Tarefas de múltiplas changes
- **WHEN** estrutura contém 5 changes com tasks.md
- **THEN** resposta inclui tarefas de todas elas em array tasks[]

### Requirement: Computar estatísticas agregadas
O endpoint SHALL retornar stats globais e por-change indicando progresso overall e por change.

#### Scenario: Stats agregadas
- **WHEN** GET /api/tasks é processado
- **THEN** resposta inclui stats { total, completed, completion, byChange {...}, byGroup {...} }

### Requirement: Suportar query parameters de filtro e cache bypass
O endpoint SHALL aceitar parâmetros: `status` (all/completed/pending) e `force` (bypass cache).

#### Scenario: Filtro por status
- **WHEN** GET `/api/tasks?status=pending`
- **THEN** resposta retorna apenas tarefas com completed=false

#### Scenario: Bypass cache
- **WHEN** GET `/api/tasks?force=true`
- **THEN** endpoint relê todos os tasks.md sem usar cache

### Requirement: Tratamento de erro robusto
O endpoint SHALL retornar status 200 com array vazio se tasks.md inválido ou não existe, sem exceções.

#### Scenario: Tasks.md inválido
- **WHEN** change contém tasks.md corrompido
- **THEN** endpoint continua processando outras changes e retorna messages[] indicando erro
