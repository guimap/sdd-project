# Specification: Tasks API Endpoint

## Overview
Endpoint REST `/api/tasks` que retorna estrutura normalizada de tarefas extraídas de todos os `tasks.md` encontrados nas estruturas de specs e changes, com metadados de progresso agregado.

## ADDED Requirements

### Requirement: GET /api/tasks retorna lista de tarefas
O endpoint SHALL responder a GET `/api/tasks` com array JSON contendo todas as tarefas de todos os tasks.md.

#### Scenario: Requisição bem-sucedida
- **WHEN** cliente faz GET `/api/tasks`
- **THEN** endpoint retorna status 200 com JSON estruturado

#### Scenario: Estrutura de resposta
- **WHEN** GET `/api/tasks` é processado
- **THEN** resposta contém campos: tasks[], status, stats com completion

### Requirement: Normalizar estrutura de tarefas
O endpoint SHALL retornar tarefas em formato consistente com fields: changeId, group, index, text, completed, groupName.

#### Scenario: Tarefa normalizada
- **WHEN** endpoint consome tasks.md de change "auth-module"
- **THEN** cada tarefa retorna com changeId="auth-module", group="1", index="1.1", completed=true/false

### Requirement: Agrupar tarefas por change
O endpoint SHALL distinguir tarefas de diferentes changes no campo changeId.

#### Scenario: Tarefas de múltiplas changes
- **WHEN** múltiplas changes contêm tasks.md
- **THEN** response inclui changeId para cada tarefa indicando origem

### Requirement: Computar estatísticas agregadas
O endpoint SHALL calcular stats com métricas: total, completed, completion percentage, por change, por grupo.

#### Scenario: Stats globais
- **WHEN** GET `/api/tasks` com 100 tarefas (60 completas)
- **THEN** stats retorna { total: 100, completed: 60, completion: 0.60 }

#### Scenario: Stats por change
- **WHEN** response contém tarefas de "change-1" (10 tarefas, 8 completas) e "change-2" (15 tarefas, 7 completas)
- **THEN** stats.byChange retorna {change-1: {total:10, completed:8}, change-2: {total:15, completed:7}}

### Requirement: Tratamento de erro se tasks.md inválido
O endpoint SHALL retornar status 200 com array vazio se tasks.md não puder ser parseado (fail-safe).

#### Scenario: Arquivo corrompido
- **WHEN** tasks.md existe mas é inválido
- **THEN** endpoint retorna tasks: [] com erro no campo messages, status 200

### Requirement: Filtro opcional por status
O endpoint SHALL aceitar query parameter `status` para filtrar: all, completed, pending.

#### Scenario: Filtro completas
- **WHEN** GET `/api/tasks?status=completed`
- **THEN** retorna apenas tarefas com completed=true

#### Scenario: Filtro pendentes
- **WHEN** GET `/api/tasks?status=pending`
- **THEN** retorna apenas tarefas com completed=false

### Requirement: Cache com invalidation
O endpoint SHALL usar cache do TasksReader com TTL 30s, aceitar `?force=true` para bypass.

#### Scenario: Cache bypass
- **WHEN** GET `/api/tasks?force=true`
- **THEN** endpoint ignora cache e relê todos os tasks.md
