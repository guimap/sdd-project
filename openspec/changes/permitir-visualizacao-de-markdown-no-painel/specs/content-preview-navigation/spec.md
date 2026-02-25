## ADDED Requirements

### Requirement: Barra de navegação com botão "Voltar" é exibida em modo detalhe
No modo detalhe, SHALL ser exibida uma barra de navegação no topo contendo um botão "Voltar" claramente identificado.

#### Scenario: Botão "Voltar" é visível
- **WHEN** componente está em modo detalhe
- **THEN** botão "Voltar" é exibido no topo esquerdo
- **AND** botão possui ícone "←" para clareza visual

#### Scenario: Clique no botão "Voltar" retorna à lista
- **WHEN** usuário clica botão "Voltar"
- **THEN** callback `onBack` é disparado
- **AND** componente retorna para modo lista

#### Scenario: Botão não aparece em modo lista
- **WHEN** componente está em modo lista
- **THEN** barra de navegação não é exibida

### Requirement: Breadcrumb exibe caminho de navegação
No modo detalhe, SHALL ser exibido um breadcrumb mostrando o caminho de navegação atual (Seção > Item).

#### Scenario: Breadcrumb é construído dinamicamente
- **WHEN** modo detalhe é ativado
- **THEN** breadcrumb é exibido com formato: "Seção > Item Selecionado"
- **AND** conteúdo é baseado em `breadcrumbTitle` prop

#### Scenario: Breadcrumb adapta-se a diferentes contextos
- **WHEN** em ChangesetBrowser: usuário seleciona uma change
- **THEN** breadcrumb exibe: "Changes > [nome-da-change]"
- **WHEN** em TasksViewer: usuário seleciona uma tarefa
- **THEN** breadcrumb exibe: "Tasks > [grupo-tarefa] > [tarefa]"
- **WHEN** em FileTree: usuário seleciona um arquivo
- **THEN** breadcrumb exibe: "Specs > [caminho-arquivo]"

### Requirement: Navegação é intuitiva e acessível
Botão "Voltar" e breadcrumb SHALL seguir padrões de acessibilidade e clareza.

#### Scenario: Botão possui aria-label descritivo
- **WHEN** botão "Voltar" é renderizado
- **THEN** possui atributo `aria-label="Voltar para lista"`

#### Scenario: Teclado: ESC retorna à lista
- **WHEN** usuário pressiona tecla ESC em modo detalhe
- **THEN** componente retorna para modo lista
- **AND** foco é mantido para navegação contínua

#### Scenario: Cores e contraste atendem WCAG AA
- **WHEN** componentes são renderizados
- **THEN** botão e breadcrumb possuem contraste mínimo de 4.5:1
- **AND** cores não dependem apenas de cor para parecer clicável
