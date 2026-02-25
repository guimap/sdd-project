# Specification: Delta Specs Viewer

## Visão Geral
Componente React especializado em renderizar especificações de delta (ADDED/MODIFIED/REMOVED requirements) com destaque visual e navegação expandível.

## ADDED Requirements

### Requirement: Renderização com destaque de delta sections
O componente SHALL detectar headers de delta (ADDED/MODIFIED/REMOVED) e renderizar com cores/ícones visuais diferenciados.

#### Scenario: Header ADDED Requirements
- **WHEN** spec contém "## ADDED Requirements"
- **THEN** exibe com ícone "+" e cor verde (#28a745)

#### Scenario: Header MODIFIED Requirements
- **WHEN** spec contém "## MODIFIED Requirements"
- **THEN** exibe com ícone "~" e cor amarela (#ffc107)

#### Scenario: Header REMOVED Requirements
- **WHEN** spec contém "## REMOVED Requirements"
- **THEN** exibe com ícone "-" e cor vermelha (#dc3545)

### Requirement: Expandir/colapsar sections de delta
O componente SHALL permitir expandir/colapsar cada seção de delta para controlar quantidade de conteúdo exibido.

#### Scenario: Collapse por padrão
- **WHEN** DeltaSpecViewer renderiza spec com múltiplos deltas
- **THEN** sections ADDED/MODIFIED/REMOVED estão colapsadas por padrão

#### Scenario: Expandir seção
- **WHEN** usuário clica em header de delta
- **THEN** section expande mostrando requirements

### Requirement: Exibir lista de specs de uma change
O componente SHALL exibir lista navegável de delta specs, permitindo seleção para visualização.

#### Scenario: Lista de specs
- **WHEN** DeltaSpecViewer recebe lista de specs de uma change
- **THEN** exibe lista de botões (um por spec), seleção atualiza conteúdo exibido
