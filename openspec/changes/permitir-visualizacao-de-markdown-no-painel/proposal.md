## Por Que

Atualmente, ao clicar em um item na aba "Changes" ou "Tasks", o conteúdo selecionado não preenche a seção de visualização em tela cheia. Isso reduz a legibilidade e força o usuário a alternar entre abas para ver detalhes completos, criando uma experiência fragmentada. O painel lateral deveria utilizar todo o espaço disponível para exibir o conteúdo selecionado, similar ao funcionamento já estabelecido na aba "Tasks".

## O Que Muda

- **Visualizador de conteúdo em tela cheia** — quando um item é selecionado (change, task, spec), o painel lateral exibe o conteúdo completo
- **Layout adaptativo** — o componente de lista passa a um modo secundário ou oculto, permitindo foco no conteúdo
- **Navegação consistente** — todos os componentes (ChangesetBrowser, TasksViewer, FileTree) seguem o mesmo padrão de visualização
- **Botão "Voltar"** — retorna à vista de lista para seleção diferente

## Capabilities

### New Capabilities

- `full-width-markdown-viewer`: Componente React que exibe markdown/conteúdo em tela cheia no sidebar, com suporte a scroll e formatação
- `sidebar-selection-handler`: Handler para gerenciar estado de seleção e alternar entre modo lista e modo detalhe nos componentes
- `content-preview-navigation`: Barra de navegação com botão "Voltar" e breadcrumb para facilitar navegação entre seções

### Modified Capabilities

- `file-tree-component`: Adicionar suporte a modo detalhe e modo lista (atualmente apenas lista)
- `changeset-browser-component`: Integrar visualizador em tela cheia para details de changes
- `tasks-viewer-component`: Padronizar com o novo padrão de visualização em tela cheia

## Impacto

- **Frontend**: Modificação nos componentes TasksViewer, ChangesetBrowser, FileTree; novo comportamento de layout
- **UX**: Melhora significativa na legibilidade e fluxo de navegação
- **API**: Sem impacto (reutiliza endpoints existentes)
- **Dependências**: Nenhuma nova dependência
- **Compatibilidade**: Totalmente backwards-compatible, refina apenas a experiência de visualização
