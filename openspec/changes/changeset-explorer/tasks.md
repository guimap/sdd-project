## 1. Setup e Preparação Backend

- [x] 1.1 Criar arquivo backend/src/changesReader.js com classe ChangesReader skeleton
- [x] 1.2 Implementar construtor ChangesReader(changesPath, specsPath) com inicialização de cache
- [x] 1.3 Adicionar propriedade cacheValidityMs = 60000 para TTL de cache (1 minuto)
- [x] 1.4 Adicionar método isCacheValid(key) para verificar expiração do cache
- [x] 1.5 Adicionar método clearCache() para limpeza manual

## 2. Backend - Parser de Proposal.md

- [x] 2.1 Implementar método parseProposal(content) que extrai título, resumo, seções
- [x] 2.2 Adicionar regex para extrair título (primeiro ## )
- [x] 2.3 Adicionar regex para extrair seção "Por Que" como resumo
- [x] 2.4 Implementar parseWhatChanges(content) para contar bullet points
- [x] 2.5 Implementar parseCapabilities(content) para extrair new/modified/removed capabilities
- [x] 2.6 Adicionar tratamento de erro com try-catch, retornar defaults se falhar
- [x] 2.7 Testar parser com proposals existentes (markdown-ui-viewer, tasks-monitor-ui)

## 3. Backend - Agregação de Changes e Metadata

- [x] 3.1 Implementar método getAllChanges() que varre todas as changes
- [x] 3.2 Adicionar lógica de varredura: fs.readdirSync(changesPath) com filter .isDirectory()
- [x] 3.3 Implementar método readChangeMetadata(changeId) para extrair metadata
- [x] 3.4 Implementar método listDeltaSpecs(changeId) para listar arquivos specs/
- [x] 3.5 Implementar método inferChangeStatus(changeId) baseado em tasks.md
- [x] 3.6 Implementar computeTaskCount(changeId) de tasks.md
- [x] 3.7 Implementar cache com isCacheValid e TTL 1 minuto
- [x] 3.8 Testar aggregação com múltiplas changes

## 4. Backend - API Endpoint /api/changes

- [x] 4.1 Importar ChangesReader em server.js
- [x] 4.2 Instanciar changesReader = new ChangesReader(...) no servidor
- [x] 4.3 Criar rota GET /api/changes que chama changesReader.getAllChanges()
- [x] 4.4 Implementar response JSON estruturado: {changes: [], stats: {total, completed}}
- [x] 4.5 Adicionar tratamento de erro com try-catch e status 500
- [x] 4.6 Testar endpoint com curl: curl http://localhost:5000/api/changes | jq .

## 5. Backend - Endpoint Detalhes de Change

- [x] 5.1 Criar rota GET /api/changes/:changeId para detalhes específicos
- [x] 5.2 Implementar leitura completa de proposal.md
- [x] 5.3 Implementar leitura de todos os delta specs (ADDED/MODIFIED/REMOVED)
- [x] 5.4 Implementar response JSON: {id, name, proposal (conteúdo), metadata, specs, taskCount}
- [x] 5.5 Adicionar validação de changeId (letras, números, hífens)
- [x] 5.6 Testar com curl: curl http://localhost:5000/api/changes/tasks-monitor-ui | jq .

## 6. Frontend - Contexto e Estado

- [x] 6.1 Adicionar ao ApiContext estado: changes = [], changesStats = null
- [x] 6.2 Implementar fetchChanges() que chama GET /api/changes
- [x] 6.3 Implementar fetchChangeDetails(changeId) que chama GET /api/changes/:changeId
- [x] 6.4 Adicionar loading states: loadingChanges, loadingChangeDetail
- [x] 6.5 Adicionar error states: errorChanges, errorChangeDetail
- [x] 6.6 Criar hook useChanges() similar a useApi()

## 7. Frontend - Componente ChangesetBrowser

- [x] 7.1 Criar frontend/src/components/ChangesetBrowser.jsx novo arquivo
- [x] 7.2 Implementar renderização de lista de changes como cards
- [x] 7.3 Adicionar card layout: nome, status, resumo, badges de specs
- [x] 7.4 Implementar expansão/collapse de change ao clicar
- [x] 7.5 Integrar carregamento de dados do context via useChanges()
- [x] 7.6 Adicionar loading spinner e error handling
- [x] 7.7 Adicionar empty state com mensagem

## 8. Frontend - Componente ChangesetDetails

- [x] 8.1 Criar frontend/src/components/ChangesetDetails.jsx
- [x] 8.2 Implementar renderização de proposal.md completo
- [x] 8.3 Adicionar metadata display (title, summary, taskCount, specs)
- [x] 8.4 Integrar MarkdownRenderer para rendering de proposal
- [x] 8.5 Adicionar loading state ao expandir
- [x] 8.6 Adicionar error handling com retry button

## 9. Frontend - Componente DeltaSpecViewer

- [x] 9.1 Criar frontend/src/components/DeltaSpecViewer.jsx
- [x] 9.2 Implementar detecção de headers ADDED/MODIFIED/REMOVED
- [x] 9.3 Adicionar cor/ícone para cada tipo de delta: verde(+), amarelo(~), vermelho(-)
- [x] 9.4 Implementar expand/collapse de cada seção de delta
- [x] 9.5 Integrar MarkdownRenderer para rendering de specs
- [x] 9.6 Adicionar lista de specs como tabs/botões para seleção
- [x] 9.7 Adicionar loading para lazy load de spec content

## 10. Frontend - Integração na Aba Changes

- [x] 10.1 Modificar componente Changes.jsx (ou Sidebar) para incluir subabas
- [x] 10.2 Adicionar subaba "Arquivos" (componente FileTree existente)
- [x] 10.3 Adicionar subaba "Histórico" (ChangesetBrowser novo)
- [x] 10.4 Implementar estado ativo de subaba
- [x] 10.5 Criar CSS para tabs e transições suaves

## 11. Frontend - Estilos CSS

- [x] 11.1 Criar frontend/src/styles/ChangesetBrowser.css
- [x] 11.2 Criar frontend/src/styles/ChangesetDetails.css
- [x] 11.3 Criar frontend/src/styles/DeltaSpecViewer.css
- [x] 11.4 Estilizar cards, badges, cores de delta (verde/amarelo/vermelho)
- [x] 11.5 Estilizar expand/collapse com animações
- [x] 11.6 Implementar layout responsivo (mobile: 768px breakpoint)
- [x] 11.7 Testar tema de cores com acessibilidade

## 12. Frontend - Filtro e Busca

- [x] 12.1 Adicionar controles de filtro no ChangesetBrowser
- [x] 12.2 Implementar filtro por status (todas/completas/em progresso)
- [x] 12.3 Implementar busca por nome de change
- [x] 12.4 Integrar filtros com estado React
- [x] 12.5 Testar alternância de filtros com atualização de lista

## 13. Integração e Testes

- [x] 13.1 Iniciar backend e testar GET /api/changes com curl
- [x] 13.2 Testar GET /api/changes/:changeId com curl
- [x] 13.3 Iniciar frontend e verificar se subaba "Histórico" aparece
- [x] 13.4 Verificar carregamento de lista de changes
- [x] 13.5 Testar expansão de change e exibição de details
- [x] 13.6 Verificar rendering de deltas com cores corretas
- [x] 13.7 Testar filtros de status
- [x] 13.8 Testar busca de changes
- [x] 13.9 Testar responsividade em mobile
- [x] 13.10 Verificar console por erros

## 14. Documentação

- [x] 14.1 Documentar endpoint /api/changes no README.md
- [x] 14.2 Adicionar exemplos de resposta da API
- [x] 14.3 Documentar query parameters e filtros
- [x] 14.4 Adicionar comentários em ChangesReader.js
- [x] 14.5 Testar instruções de setup com npm install && npm run dev
