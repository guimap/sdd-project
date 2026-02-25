# Specification: Changeset Browser

## Visão Geral
Componente React que exibe lista de todas as changes com cards informativos e navegação hierárquica, funcionando como "Histórico" dentro da aba Changes.

## ADDED Requirements

### Requirement: Exibir lista de Changes como cards
O componente SHALL renderizar cada change como card com: nome, status, resumo do proposal, badges de specs.

#### Scenario: Card de change
- **WHEN** ChangesetBrowser renderiza lista de changes
- **THEN** cada change exibe em card com nome, ícone de status, e primeira linha do proposal

#### Scenario: Badges de specs
- **WHEN** change contém 4 specs (2 new, 2 modified)
- **THEN** card exibe badges "NEW: 2" (verde) e "MODIFIED: 2" (amarelo)

### Requirement: Expandir change para ver detalhes
O componente SHALL permitir clicar em card para expandir e exibir ChangesetDetails (proposal + delta specs).

#### Scenario: Expandir change
- **WHEN** usuário clica em card da change
- **THEN** change expande mostrando proposal completo e lista de delta specs

### Requirement: Filtro e busca de changes
O componente SHALL prover controles para filtrar changes por status (todas/completas/em progresso) e busca por nome.

#### Scenario: Filtro por status
- **WHEN** usuário seleciona filtro "Completas"
- **THEN** lista exibe apenas changes com status = completed

#### Scenario: Busca por nome
- **WHEN** usuário digita "auth" na barra de busca
- **THEN** lista filtra mostrando apenas changes contendo "auth" no nome

### Requirement: Carregar dados via /api/changes
O componente SHALL chamar GET `/api/changes` para obter lista de todas as changes.

#### Scenario: Carregamento inicial
- **WHEN** ChangesetBrowser monta
- **THEN** chama `/api/changes` e exibe lista
