## 1. Setup e Estrutura Inicial

- [x] 1.1 Criar estrutura de diretórios do projeto (backend, frontend, raiz)
- [x] 1.2 Inicializar package.json para backend (Node.js/Express)
- [x] 1.3 Inicializar package.json para frontend (React 18)
- [x] 1.4 Configurar linter (ESLint) e formatter (Prettier) para ambos os projetos
- [x] 1.5 Configurar .gitignore apropriado para Node.js e React

## 2. Backend - Desenvolvimento da API (Express)

- [x] 2.1 Criar servidor Express básico na porta padrão
- [x] 2.2 Implementar módulo markdown-reader (scanning recursivo, cache)
- [x] 2.3 Implementar endpoint GET `/api/structure` que retorna árvore de specs
- [x] 2.4 Implementar endpoint GET `/api/files/:filePath` para conteúdo específico
- [x] 2.5 Adicionar validação e sanitização de paths (prevenir path traversal)
- [x] 2.6 Implementar endpoint GET `/api/search?q=termo` para busca
- [x] 2.7 Adicionar tratamento de erros estruturado com respostas JSON
- [x] 2.8 Adicionar CORS para comunicação com frontend em desenvolvimento

## 3. Frontend - Estrutura React

- [x] 3.1 Criar aplicação React com create-react-app ou Vite
- [x] 3.2 Instalar dependências: marked, highlight.js, axios
- [x] 3.3 Estruturar componentes: App, Sidebar, FileTree, ContentViewer, SearchBar
- [x] 3.4 Configurar routing com React Router (opcional para SPA)
- [x] 3.5 Implementar estado global com Context API ou Redux

## 4. Frontend - Componente de Navegação

- [x] 4.1 Implementar componente FileTree que exibe estrutura em árvore
- [x] 4.2 Adicionar funcionalidade expandir/colapsar de diretórios
- [x] 4.3 Implementar seleção de arquivo e destaque visual
- [x] 4.4 Adicionar ícones para diretórios e arquivos
- [x] 4.5 Carregar estrutura via API `/api/structure` ao montar

## 5. Frontend - Componente de Busca

- [x] 5.1 Criar componente SearchBar com input text
- [x] 5.2 Implementar debounce na busca para melhor performance
- [x] 5.3 Chamar API `/api/search?q=termo` quando usuário digita
- [x] 5.4 Atualizar FileTree para mostrar apenas resultados da busca
- [x] 5.5 Adicionar botão para limpar busca e retornar visualização completa

## 6. Frontend - Renderização de Markdown

- [x] 6.1 Implementar componente MarkdownRenderer utilizando marked.js
- [x] 6.2 Integrar highlight.js para syntax highlighting em code blocks
- [x] 6.3 Aplicar estilos CSS para rendered markdown (headers, listas, tabelas)
- [x] 6.4 Adicionar suporte para links internos (navegar entre specs)
- [x] 6.5 Testar renderização com diferentes tipos de markdown

## 7. Integração Frontend-Backend

- [x] 7.1 Criar cliente HTTPfunção para chamadas à API
- [x] 7.2 Integrar carregamento de estrutura ao montar aplicação
- [x] 7.3 Integrar carregamento de conteúdo quando arquivo é selecionado
- [x] 7.4 Adicionar loading indicators durante requisições
- [x] 7.5 Implementar tratamento de erros com mensagens ao usuário

## 8. Design e UX

- [x] 8.1 Criar layout responsivo (desktop, tablet, mobile)
- [x] 8.2 Implementar tema visual (cores, tipografia, espaçamento)
- [x] 8.3 Adicionar sidebar colapsável em mobile (hamburger menu)
- [x] 8.4 Estilizar FileTree com hover efectos e indicadores visuais
- [x] 8.5 Estilizar ContentViewer com fonts legíveis e contraste adequado

## 9. Navegação com URLs

- [ ] 9.1 Implementar hash routing (#/specs/...) ou browser history API
- [ ] 9.2 Persistir seleção atual na URL
- [ ] 9.3 Permitir reload de página e manter arquivo selecionado
- [ ] 9.4 Implementar título da página dinâmico baseado no arquivo

## 10. Testes e Validação

- [ ] 10.1 Criar testes unitários para módulo markdown-reader
- [ ] 10.2 Criar testes para endpoints REST do backend
- [ ] 10.3 Testar validação de paths (security)
- [ ] 10.4 Criar testes para componentes React principais
- [ ] 10.5 Testes E2E: navegar, buscar, renderizar markdown

## 11. Documentação e Deploy Local

- [x] 11.1 Escrever README.md com instruções de setup
- [x] 11.2 Documentar endpoints da API
- [x] 11.3 Criar script para iniciar backend em desenvolvimento
- [x] 11.4 Criar script para iniciar frontend em desenvolvimento
- [x] 11.5 Testar aplicação completa em ambiente local
