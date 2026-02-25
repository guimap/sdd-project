## 1. Setup e Preparação

- [x] 1.1 Criar arquivo frontend/src/components/FullWidthViewer.jsx com skeleton do componente
- [x] 1.2 Definir props interface do FullWidthViewer: showDetail, onBack, ListComponent, DetailComponent, breadcrumbTitle
- [x] 1.3 Criar tipo/PropTypes para FullWidthViewer

## 2. Implementação do Componente FullWidthViewer

- [x] 2.1 Implementar renderização condicional (modo lista vs modo detalhe)
- [x] 2.2 Implementar botão "Voltar" com callback onBack
- [x] 2.3 Implementar breadcrumb que exibe breadcrumbTitle
- [x] 2.4 Adicionar styling para breadcrumb e botão "Voltar"
- [x] 2.5 Implementar espaçamento e padding para modo detalhe em tela cheia
- [x] 2.6 Testar componente isoladamente com Storybook/exemplo

## 3. CSS e Estilos do FullWidthViewer

- [x] 3.1 Criar arquivo frontend/src/styles/FullWidthViewer.css
- [x] 3.2 Estilizar botão "Voltar" (ícone, hover, active states)
- [x] 3.3 Estilizar breadcrumb (fonte, cor, separadores)
- [x] 3.4 Garantir modo detalhe ocupa 100% altura/largura
- [x] 3.5 Adicionar animações suaves de transição entre modos
- [x] 3.6 Testar responsividade em mobile (breakpoint 768px)

## 4. Refatoração de TasksViewer

- [x] 4.1 Adicionar estado local viewMode ao TasksViewer
- [x] 4.2 Adicionar estado selectedTaskId para rastrear tarefa selecionada
- [x] 4.3 Envolver TasksViewer com FullWidthViewer (ListComponent = tarefas, DetailComponent = detalhe)
- [x] 4.4 Implementar onClick handler no item de tarefa que seta selectedTaskId e viewMode
- [x] 4.5 Implementar onBack que limpa selectedTaskId e volta para modo lista
- [x] 4.6 Testar cliques em tarefas, voltar, persistência de seleção
- [x] 4.7 Verificar se CSS existente do TasksViewer ainda funciona

## 5. Refatoração de ChangesetBrowser

- [x] 5.1 Adicionar estado viewMode (list/detail) ao ChangesetBrowser
- [x] 5.2 Adicionar estado selectedChangeId para rastrear seleção
- [x] 5.3 Remover divisão lado-a-lado existente (changes-list + changes-detail)
- [x] 5.4 Envolver com FullWidthViewer
- [x] 5.5 ListComponent = lista de changes com onClick handler
- [x] 5.6 DetailComponent = ChangesetDetails
- [x] 5.7 Implementar onBack callback
- [x] 5.8 Testar cliques em cards de changes
- [x] 5.9 Verificar breadcrumb mostra corretamente "Changes > nome-da-change"
- [x] 5.10 Validar ChangesetDetails ainda carrega dados corretamente

## 6. Refatoração de FileTree

- [x] 6.1 Adicionar estado viewMode ao FileTree
- [x] 6.2 Adicionar estado selectedFilePath para arquivo selecionado
- [x] 6.3 Implementar onClick handler quando arquivo markdown é clicado
- [x] 6.4 Criar componente FileDetailViewer para exibir conteúdo do arquivo
- [x] 6.5 Envolver com FullWidthViewer
- [x] 6.6 Implementar onBack para retornar à árvore
- [x] 6.7 Testar cliques em arquivos markdown
- [x] 6.8 Verificar breadcrumb mostra "Specs > [caminho]"

## 7. Navegação por Teclado

- [x] 7.1 Adicionar listener para tecla ESC no FullWidthViewer
- [x] 7.2 Disparar onBack quando ESC é pressionado
- [x] 7.3 Adicionar aria-label no botão "Voltar" para acessibilidade
- [x] 7.4 Testar navegação ESC em todos os componentes

## 8. Testes End-to-End

- [x] 8.1 Clicar em task → exibe detalhe em tela cheia
- [x] 8.2 Botão "Voltar" em task → retorna à lista
- [x] 8.3 Breadcrumb correto em modo detalhe
- [x] 8.4 Clicar em change card → exibe detalhe change em tela cheia
- [x] 8.5 Navegação Entre abas (Specs ↔ Changes ↔ Tasks) funciona corretamente
- [x] 8.6 Estado de seleção não é perdido ao alternar abas
- [x] 8.7 Arquivos markdown em FileTree abrem em tela cheia
- [x] 8.8 Testar em navegador mobile/responsive
- [x] 8.9 Console sem erros durante navegação

## 9. Validação de UX

- [x] 9.1 Verificar todas as cores estão dentro de padrões WCAG AA
- [x] 9.2 Testar com screen reader (modo detalhe é anunciado)
- [x] 9.3 Verificar altura de linha e tamanho de fonte do breadcrumb
- [x] 9.4 Confirmar scroll funciona corretamente em modo detalhe
- [x] 9.5 Animations são smooth (60fps) em transições

## 10. Finalização

- [x] 10.1 Remover CSS antigo de lado-a-lado (se aplicável)
- [x] 10.2 Atualizar comentários no código
- [x] 10.3 Verificar build sem warnings
- [x] 10.4 Executar npm test / npm run lint
- [x] 10.5 Documentar novo padrão de componentes em README
