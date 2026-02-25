## ADDED Requirements

### Requirement: Ler arquivos Markdown recursivamente
O sistema DEVE ser capaz de escanear recursivamente os diretórios `openspec/specs/` e `openspec/changes/` para encontrar todos os arquivos com extensão `.md` e seus metadados (caminho, tamanho, data de modificação).

#### Scenario: Escanear diretório specs completo
- **WHEN** o backend inicia ou recebe uma requisição para carregar a estrutura
- **THEN** o sistema lê recursivamente todos os arquivos `.md` em `openspec/specs/` e retorna a estrutura hierárquica completa

#### Scenario: Detectar arquivo modificado
- **WHEN** um arquivo `.md` é modificado no disco
- **THEN** o sistema atualiza o timestamp de modificação no metadado

### Requirement: Extrair conteúdo e metadados
O sistema DEVE extrair e armazenar o conteúdo completo de cada arquivo Markdown, incluindo metadados como header principal (`#`), descrição breve e tags.

#### Scenario: Extrair título do arquivo
- **WHEN** o sistema lê um arquivo `spec.md`
- **THEN** identifica o primeiro header (`#`) como título e o extrair para metadados

#### Scenario: Retornar conteúdo completo
- **WHEN** um arquivo é solicitado
- **THEN** o sistema retorna todo o conteúdo Markdown sem modificações

### Requirement: Suportar cache de estrutura
O sistema DEVE manter um cache em memória da estrutura de diretórios para melhorar performance em buscas repetidas.

#### Scenario: Usar cache na segunda requisição
- **WHEN** dois clientes solicitam a estrutura em sequência
- **THEN** a segunda requisição é servida do cache sem ler do disco

#### Scenario: Invalidar cache após mudança
- **WHEN** a estrutura de diretórios muda (arquivo adicionado/removido)
- **THEN** o cache é invalidado e reconstruído na próxima requisição
