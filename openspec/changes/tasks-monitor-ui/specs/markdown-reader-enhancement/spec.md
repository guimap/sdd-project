# Specification Delta: Markdown Reader Enhancement

## Overview
Estende o módulo `MarkdownReader.js` com novos métodos para suportar leitura e parsing de arquivos `tasks.md` deixando funcionalidade existente intacta.

## MODIFIED Requirements

### Requirement: Estender MarkdownReader com método readTasks()
O módulo SHALL adicionar método público `readTasks(changeId)` que retorna array de tarefas parseadas de um tasks.md específico.

#### Scenario: Ler tasks de um change
- **WHEN** MarkdownReader.readTasks("change-id") é chamado
- **THEN** método retorna array de objetos { group, index, text, completed }

### Requirement: Suportar cache separado para tasks
O módulo SHALL manter cache separado de tasks.md independente do cache de specs/markdown, com TTL configurável.

#### Scenario: Cache de tasks com TTL próprio
- **WHEN** readTasks() é chamado em sequência
- **THEN** primeira chamada lê arquivo, chamadas seguintes retornam cache se não expirou

### Requirement: Parseamento robusto de checkboxes
O módulo SHALL usar regex para extrair padrão "- [x/] numero. Descrição" mantendo estrutura hierárquica.

#### Scenario: Parse checkbox markdown
- **WHEN** tasks.md contém "## 1. Setup\n- [x] 1.1 Task"
- **THEN** parseamento extrai grupo=1, index=1.1, completed=true

### Requirement: Agregar stats de progresso
O módulo SHALL computar automaticamente total, completed, completion percentage para cada extração.

#### Scenario: Computar stats
- **WHEN** readTasks() retorna 40 tarefas das quais 25 completas
- **THEN** inclui stats { total: 40, completed: 25, completion: 0.625 } no resultado
