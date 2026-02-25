# Specification: Changeset Details

## Visão Geral
API e componente React para exibir detalhes completos de uma change específica, incluindo proposal.md, metadata, e lista de especificações associadas.

## ADDED Requirements

### Requirement: GET /api/changes/:changeId retorna detalhes da change
O endpoint SHALL responder a GET `/api/changes/:changeId` com objeto JSON contendo proposal, metadata, e lista de specs.

#### Scenario: Requisição bem-sucedida
- **WHEN** cliente faz GET `/api/changes/tasks-monitor-ui`
- **THEN** endpoint retorna status 200 com JSON estruturado

#### Scenario: Estrutura de detalhes
- **WHEN** GET `/api/changes/:changeId` é processado
- **THEN** resposta contém: id, name, proposal (conteúdo), metadata (title, summary, taskCount), specs (lista de delta specs)

### Requirement: Extrair metadata de proposal.md
O backend SHALL parsear proposal.md e extrair: título principal (primeiro ## ), resumo (Why section), contagem de tarefas do tasks.md.

#### Scenario: Metadata extraída
- **WHEN** change "auth-module" contém proposal.md com "## Por Que\n\nProblema X"
- **THEN** metadata retorna {title: "Por Que", summary: "Problema X...", taskCount: 15}

### Requirement: Componente ChangesetDetails exibe proposal
O componente SHALL renderizar change details em layout legível com proposal.md renderizado como markdown.

#### Scenario: Exibição de proposal
- **WHEN** ChangesetDetails recebe changeId via props
- **THEN** exibe título, metadata, e proposal renderizado com syntax highlighting
