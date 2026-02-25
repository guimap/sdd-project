# Specification: Task Progress Visualization

## Overview
Componentes React e estilos CSS especializados para renderizar visualizações de progresso de tarefas: barras, porcentagens, indicadores de completion status, e animações.

## ADDED Requirements

### Requirement: Barra de progresso horizontal
O componente SHA LL renderizar barra horizontal visual indicando progresso (0-100%).

#### Scenario: Barra 50% completa
- **WHEN** ProgressBar recebe completed=5 total=10
- **THEN** exibe barra horizontal preenchida até 50%

#### Scenario: Barra 100% completa
- **WHEN** ProgressBar recebe completed=10 total=10
- **THEN** exibe barra totalmente preenchida com cor de sucesso

### Requirement: Rótulo de progresso
O componente SHALL exibir número máquinas formatted "X/Y" e percentual junto à barra.

#### Scenario: Rótulo formatted
- **WHEN** ProgressBar renderiza 8/10 tarefas completas
- **THEN** exibe label "8/10 (80%)" ao lado da barra

### Requirement: Cores contextuais
O componente SHALL usar cores para indicar status: cinza (0%), amarelo (25-75%), verde (>75%).

#### Scenario: Cor para progresso baixo
- **WHEN** completion é 0-25%
- **THEN** barra é cinza/neutra

#### Scenario: Cor para progresso alto
- **WHEN** completion é >75%
- **THEN** barra é verde/sucesso

### Requirement: Ícone de checkbox
O componente SHALL renderizar checkbox visual customizado (checked/unchecked) para cada tarefa.

#### Scenario: Checkbox checked
- **WHEN** tarefa tem completed=true
- **THEN** exibe checkbox preenchido com checkmark

#### Scenario: Checkbox unchecked
- **WHEN** tarefa tem completed=false
- **THEN** exibe checkbox vazio

### Requirement: Animação de mudança de estado
O componente SHALL animar transições visuales quando progresso muda (ex: barra expande suavemente).

#### Scenario: Animação ao completar tarefa
- **WHEN** tarefa muda de pendente para completa
- **THEN** barra anima suavemente aumentando de width

### Requirement: Compacto e responsivo
O componente SHALL adaptar layout para telas pequenas (mobile), reduzindo rótulos se necessário.

#### Scenario: Layout mobile
- **WHEN** tela é menor que 768px
- **THEN** rótulos são abreviados ou ocultos, apenas ícone e barra visíveis

### Requirement: Tema integrado com aplicação
Os estilos SHALL usar variáveis CSS da aplicação (cores de tema, tipografia) para coerência visual.

#### Scenario: Variáveis CSS
- **WHEN** ProgressBar renderiza
- **THEN** usa cores primárias e fontes definidas em index.css
