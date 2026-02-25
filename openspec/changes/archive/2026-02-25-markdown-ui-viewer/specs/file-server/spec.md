## ADDED Requirements

### Requirement: Servir estrutura de diretórios via GET
O sistema DEVE expor um endpoint GET `/api/structure` que retorna a estrutura hierárquica completa de specs e changes em formato JSON.

#### Scenario: Requisição GET para estrutura
- **WHEN** cliente faz GET em `/api/structure`
- **THEN** servidor retorna JSON com lista de todos os diretórios e arquivos markdown com metadados

#### Scenario: Resposta inclui metadados
- **WHEN** a estrutura é retornada
- **THEN** cada arquivo contém: `path`, `name`, `type` (file|directory), `updatedAt`, `title`

### Requirement: Servir conteúdo de arquivo específico
O sistema DEVE expor um endpoint GET `/api/files/:filePath` que retorna o conteúdo Markdown completo de um arquivo específico.

#### Scenario: Requisição GET para arquivo específico
- **WHEN** cliente faz GET em `/api/files/specs/user-auth/spec.md`
- **THEN** servidor retorna o conteúdo completo do arquivo Markdown

#### Scenario: Validar caminho seguro
- **WHEN** cliente tenta acessar `/api/files/../../../etc/passwd`
- **THEN** servidor rejeita a requisição com erro 400 ou 403

### Requirement: Buscar arquivos por nome ou conteúdo
O sistema DEVE expor um endpoint GET `/api/search?q=termo` que retorna lista de arquivos que contêm o termo de busca.

#### Scenario: Busca por término em título
- **WHEN** cliente faz GET em `/api/search?q=authentication`
- **THEN** servidor retorna lista de arquivos cujo título ou conteúdo contém "authentication"

#### Scenario: Busca vazia retorna todos
- **WHEN** cliente faz GET em `/api/search` (sem query param)
- **THEN** servidor retorna lista completa de arquivos

### Requirement: Retornar erros estruturados
O sistema DEVE retornar respostas com os códigos HTTP corretos e mensagens de erro em JSON.

#### Scenario: Arquivo não encontrado
- **WHEN** cliente solicita arquivo inexistente
- **THEN** servidor retorna 404 com mensagem de erro estruturada

#### Scenario: Erro interno do servidor
- **WHEN** ocorre erro inesperado na leitura de arquivo
- **THEN** servidor retorna 500 com mensagem de erro genérica
