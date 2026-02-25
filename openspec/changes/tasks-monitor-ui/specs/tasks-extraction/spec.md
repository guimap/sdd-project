# Specification: Tasks Extraction

## Overview
Module `TasksReader.js` que escaneia estrutura de changes e extrai dados de tarefas de arquivos `tasks.md` com parsing de checkboxes markdown e estrutura hierárquica.

## ADDED Requirements

### Requirement: Parse tasks.md com estrutura de grupos
O módulo SHALL extrair tarefas de arquivo `tasks.md` mantendo estrutura de grupos/seções definida por headers (## Grupo).

#### Scenario: Parse grupo com tarefas
- **WHEN** TasksReader processa arquivo `tasks.md` contendo "## 1. Setup\n\n- [x] 1.1 Tarefa"
- **THEN** extrai grupo "1" com nome "Setup" contendo tarefa "1.1" marcada como completa

### Requirement: Detectar status de checkbox
O módulo SHALL interpretar checkboxes markdown `[x]` como completo e `[ ]` como pendente.

#### Scenario: Tarefa completa
- **WHEN** TasksReader encontra "- [x] 1.1 Tarefa"
- **THEN** marca tarefa com status completed=true

#### Scenario: Tarefa pendente
- **WHEN** TasksReader encontra "- [ ] 2.3 Tarefa"
- **THEN** marca tarefa com status completed=false

### Requirement: Manter compatibilidade com variações de formato
O módulo SHALL aceitar variações menores de espaçamento e formatação, com fallback robusto.

#### Scenario: Checkbox com espaços extras
- **WHEN** TasksReader encontra "-  [ ]  Tarefa" (espaços extras)
- **THEN** parseamento sucede (trim aplicado)

#### Scenario: Formato malformado
- **WHEN** arquivo tasks.md não segue padrão esperado
- **THEN** módulo retorna array vazio sem exceção

### Requirement: Cache de tasks.md com invalidation
O módulo SHALL manter cache em memória de tasks extraídas com revalidation automática.

#### Scenario: Cache válido
- **WHEN** readTasks() chamado dentro de 30s da última leitura
- **THEN** retorna dados de cache sem reler arquivo

#### Scenario: Cache expirado
- **WHEN** readTasks() chamado após 30s
- **THEN** relê arquivo e atualiza cache

### Requirement: Agregar estatísticas de progresso
O módulo SHALL computar estatísticas: total de tarefas, completas, e completion percentage por grupo e globalmente.

#### Scenario: Cálculo de progresso
- **WHEN** TasksReader processa 50 tarefas das quais 30 estão completas
- **THEN** retorna completion=0.60 e stats={ "total": 50, "completed": 30 }
