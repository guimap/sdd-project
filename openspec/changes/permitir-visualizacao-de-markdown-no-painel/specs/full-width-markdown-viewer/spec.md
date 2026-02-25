## ADDED Requirements

### Requirement: Componente FullWidthViewer renderiza conteúdo em tela cheia
O componente FullWidthViewer SHALL exibir alternadamente uma lista de itens e um detalhe selecionado em tela cheia, gerenciando a alternância com estado local.

#### Scenario: Modo lista exibido por padrão
- **WHEN** componente FullWidthViewer é montado
- **THEN** modo lista é exibido (viewMode = 'list')

#### Scenario: Transição para modo detalhe
- **WHEN** usuário clica em um item da lista
- **THEN** componente alterna para modo detalhe (viewMode = 'detail')
- **AND** componente DetailComponent é renderizado em tela cheia

#### Scenario: Voltar para modo lista
- **WHEN** usuário clica botão "Voltar" em modo detalhe
- **THEN** componente retorna para modo lista
- **AND** estado de seleção é preservado para retorno posterior

#### Scenario: Ocupação de espaço
- **WHEN** FullWidthViewer está em qualquer modo
- **THEN** componente ocupa 100% da altura/largura disponível do container

### Requirement: Componente exibe breadcrumb de navegação
O componente FullWidthViewer SHALL exibir um breadcrumb no topo do modo detalhe para orientação do usuário.

#### Scenario: Breadcrumb mostra caminho de navegação
- **WHEN** componente está em modo detalhe
- **THEN** breadcrumb é exibido com formato: "Kategoria > Item Selecionado"

#### Scenario: Breadcrumb desaparece em modo lista
- **WHEN** componente volta para modo lista
- **THEN** breadcrumb desaparece

### Requirement: Componente recebe props de configuração
O componente FullWidthViewer SHALL aceitar props para customização de conteúdo renderizado.

#### Scenario: Props obrigatórias
- **WHEN** FullWidthViewer é instanciado
- **THEN** aceita props: `showDetail` (boolean), `onBack` (function), `ListComponent` (JSX), `DetailComponent` (JSX), `breadcrumbTitle` (string opcional)

#### Scenario: Props são utilizadas
- **WHEN** props são atualizadas
- **THEN** componente re-renderiza com conteúdo atualizado
