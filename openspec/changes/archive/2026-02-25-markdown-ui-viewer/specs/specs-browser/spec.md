## ADDED Requirements

### Requirement: Exibir navegação em árvore
A aplicação DEVE exibir a estrutura de specs e changes em uma árvore hierárquica navegável.

#### Scenario: Expandir diretório
- **WHEN** usuário clica em ícone de expansão ao lado de um diretório
- **THEN** diretório se expande mostrando seus arquivos e subdiretórios

#### Scenario: Colapsar diretório
- **WHEN** usuário clica em ícone de colapso ao lado de diretório expandido
- **THEN** diretório se fecha escondendo seu conteúdo

#### Scenario: Carregamento inicial da árvore
- **WHEN** aplicação carrega
- **THEN** árvore é populada com estrutura completa via API

### Requirement: Exibir conteúdo do arquivo selecionado
A aplicação DEVE carregar e exibir o conteúdo Markdown do arquivo selecionado na árvore.

#### Scenario: Selecionar arquivo
- **WHEN** usuário clica em um arquivo na árvore
- **THEN** conteúdo do arquivo é carregado e exibido no painel principal

#### Scenario: Renderizar markdown selecionado
- **WHEN** arquivo é selecionado
- **THEN** conteúdo é renderizado como HTML formatado

### Requirement: Interface responsiva
A aplicação DEVE ser usável em diferentes tamanhos de tela (desktop, tablet, mobile).

#### Scenario: Layout desktop
- **WHEN** aplicação é acessada em desktop
- **THEN** árvore fica em painel lateral, conteúdo ocupa espaço principal

#### Scenario: Layout mobile
- **WHEN** aplicação é acessada em mobile
- **THEN** navegação é acessível via menu hambúrguer, conteúdo usa tela inteira

### Requirement: Busca e filtro
A aplicação DEVE permitir que usuário busque arquivos ou filtre por termo.

#### Scenario: Buscar por termo
- **WHEN** usuário digita termo na caixa de busca
- **THEN** lista de arquivos é filtrada para mostrar apenas matches

#### Scenario: Limpar busca
- **WHEN** usuário limpa campo de busca
- **THEN** árvore retorna para visualização completa

### Requirement: Navegação com URLs
A aplicação DEVE suportar URLs diretas para arquivos específicos.

#### Scenario: Acessar arquivo por URL
- **WHEN** usuário acessa `/viewer#/specs/user-auth/spec.md`
- **THEN** aplicação carrega e exibe aquele arquivo específico
