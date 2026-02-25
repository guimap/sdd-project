## ADDED Requirements

### Requirement: TasksViewer suporta modo lista/detalhe
O componente TasksViewer SHALL usar o FullWidthViewer para alternar entre display de lista de tarefas e detalhe de tarefa selecionada.

#### Scenario: Lista de tarefas exibida por padrão
- **WHEN** TasksViewer é montado
- **THEN** modo lista com agrupamento de tarefas é exibido

#### Scenario: Seleção de tarefa expande detalhe
- **WHEN** usuário clica em uma tarefa
- **THEN** componente alterna para modo detalhe
- **AND** tarefa selecionada é exibida em tela cheia

#### Scenario: Voltar da tarefa para lista
- **WHEN** usuário clica botão "Voltar" no detalhe
- **THEN** modo lista é restaurado
- **AND** seleção anterior é memorizada

### Requirement: ChangesetBrowser suporta modo lista/detalhe aprimorado
O componente ChangesetBrowser SHALL ser refatorado para usar FullWidthViewer, removendo a divisão lado-a-lado e exibindo detalhe em tela cheia.

#### Scenario: Lista de changes exibida inicialmente
- **WHEN** ChangesetBrowser é montado
- **THEN** modo lista com cards de changes é exibido

#### Scenario: Clique em change expande detalhe
- **WHEN** usuário clica em um card de change
- **THEN** componente ChangesetDetails é exibido em tela cheia
- **AND** lista de changes fica oculta

#### Scenario: Voltar da change para lista
- **WHEN** usuário clica botão "Voltar"
- **THEN** lista de changes é restaurada

### Requirement: FileTree suporta modo lista/detalhe
O componente FileTree SHALL oferecer opção de visualizar arquivo selecionado em tela cheia usando FullWidthViewer.

#### Scenario: Árvore de arquivos exibida normalmente
- **WHEN** FileTree é montado
- **THEN** modo lista (árvore expandível) é exibido

#### Scenario: Clique em arquivo abre detalhe
- **WHEN** usuário clica em um arquivo markdown
- **THEN** componente alterna para modo detalhe
- **AND** conteúdo do arquivo é exibido em tela cheia

#### Scenario: Voltar da visualização de arquivo
- **WHEN** usuário clica botão "Voltar"
- **THEN** modo lista (árvore) é restaurado
