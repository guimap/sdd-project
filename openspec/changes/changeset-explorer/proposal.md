## Por Que

Atualmente, a aba "Changes" exibe apenas a estrutura de arquivos das mudanças, sem fornecer contexto sobre o que foi mudado, por que foi mudado ou qual foi o impacto no projeto. O padrão OpenSpec define que cada `change` contém um `proposal.md` descrevendo a mudança e `specs/` com deltas detalhando os requisitos alterados. Esses dados valiosos não estão sendo aproveitados na UI, perdendo uma oportunidade de oferecer visibilidade clara do histórico de evolução do projeto.

## O Que Muda

- **Nova seção "Histórico" dentro da aba Changes** - exibe lista de todas as mudanças (changes) com cards informativos
- **Cada card de change mostra**: nome, status (em progresso/completa), descrição do proposal.md, e badges de "Especificações" 
- **Visualizador de Delta Specs** - ao clicar em uma change ou especificação, expande uma seção mostrando os delta specs (ADDED/MODIFIED/REMOVED requirements)
- **Timeline visual (opcional)** - exibe ordem cronológica das changes
- **Breadcrumb/navegação** - facilitando navegação entre changes > specs > deltas

## Capabilities

### New Capabilities

- `changeset-details`: API endpoint e componente para exibir detalhes de uma change específica (proposal.md + metadata)
- `delta-specs-viewer`: Componente React que renderiza delta specs com destaque visual para ADDED/MODIFIED/REMOVED
- `changeset-browser`: Componente que exibe lista de todas as changes com cards, filtros e navegação hierárquica
- `changes-metadata-api`: Endpoint `/api/changes` que retorna lista de changes com metadados extraídos do proposal.md

### Modified Capabilities

- `markdown-reader`: Adicionar método para extrair metadata de proposal.md (título, resumo, número de tarefas)
- `markdown-renderer`: Suportar renderização especial de headers de delta specs (ADDED/MODIFIED/REMOVED) com cores de contexto

## Impacto

- **Backend**: Novo módulo ChangesReader.js (~200 linhas), novo endpoint `/api/changes`, extensão do MarkdownReader
- **Frontend**: Novo componente ChangesetBrowser.jsx, ChangesetDetails.jsx, DeltaSpecViewer.jsx, estilos CSS
- **API**: Novo contrato: `GET /api/changes` retorna `{changes: [{id, name, proposal, specs, status, taskCount}]}`
- **UX**: Melhor visibilidade do histórico de mudanças, facilitando compreensão da evolução do projeto
- **Dependências**: Nenhuma nova dependência
- **Compatibilidade**: Totalmente backwards-compatible, adiciona funcionalidade à aba Changes existente
