# Specification: Changes Metadata API

## Visão Geral
Endpoint REST `/api/changes` que retorna lista de todas as changes com metadados extraídos dos arquivos (proposal.md, tasks.md, specs/).

## ADDED Requirements

### Requirement: GET /api/changes retorna lista de changes
O endpoint SHALL responder a GET `/api/changes` com array JSON contendo todas as changes com metadados.

#### Scenario: Requisição bem-sucedida
- **WHEN** cliente faz GET `/api/changes`
- **THEN** endpoint retorna status 200 com array de changes

### Requirement: Normalizar estrutura de cada change
O endpoint SHALL retornar cada change em formato consistente: {id, name, proposal, metadata, specs, taskCount}.

#### Scenario: Change normalizada
- **WHEN** GET `/api/changes` processa change "auth-module"
- **THEN** retorna object com id="auth-module", name="auth-module", proposal (conteúdo), metadata {...}, specs [...], taskCount=12

### Requirement: Extrair metadata de proposal.md
O endpoint SHALL parsear proposal.md de cada change e extrair: título (primeiro ##), resumo (seção Why), número de tópicos (What Changes).

#### Scenario: Metadata extraction
- **WHEN** proposal.md contém "## Por Que\n\nProblema X\n\n## O Que Muda\n\n- Item 1\n- Item 2"
- **THEN** metadata retorna {title: "Por Que", summary: "Problema X", changeCount: 2}

### Requirement: Listar delta specs de cada change
O endpoint SHALL retornar lista de delta specs (arquivos em specs/) com caminho e conteúdo breve.

#### Scenario: Delta specs list
- **WHEN** change contém specs/auth-api/spec.md e specs/auth-ui/spec.md
- **THEN** specs array retorna [{name: "auth-api", path: "auth-api/spec.md"}, {name: "auth-ui", path: "auth-ui/spec.md"}]

### Requirement: Determinar status da change
O endpoint SHALL inferir status de cada change verificando tasks.md (% completas) e arquivo de conclusão.

#### Scenario: Status completed
- **WHEN** change tem tasks.md com 100% de completas
- **THEN** status = "completed"

#### Scenario: Status in-progress
- **WHEN** change tem tasks.md com < 100% de completas
- **THEN** status = "in-progress"

### Requirement: Cache com TTL
O endpoint SHALL usar cache em memória com TTL 1 minuto para metadata (conteúdo de delta specs carrega on-demand).

#### Scenario: Cache hit
- **WHEN** GET `/api/changes` chamado dentro de 1 minuto da última chamada
- **THEN** retorna dados cacheados
