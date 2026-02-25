# Markdown UI Viewer 📚

Uma aplicação web moderna para visualizar e navegar arquivos Markdown armazenados na estrutura OpenSpec (`openspec/specs/` e `openspec/changes/`).

## 🎯 Características

✅ **Navegação Intuitiva** - Explore specs e changes em uma árvore de diretórios  
✅ **Renderização Markdown** - Renderização com estilo, tabelas, código com syntax highlighting  
✅ **Busca em Tempo Real** - Procure por termos em todos os arquivos  
✅ **Design Responsivo** - Funciona em desktop, tablet e mobile  
✅ **API REST** - Backend bem estruturado para servir conteúdo  
✅ **Modern Stack** - React 18 + Express + Vite  

## 🚀 Quick Start

### Pré-requisitos

- Node.js 16+ (https://nodejs.org/)
- npm 8+

### Instalação

1. **Clone ou acesse o repositório:**

```bash
cd /workspaces/sdd-project/markdown-ui
```

2. **Instale as dependências:**

```bash
npm run install-all
```

Isso instalará dependências para o projeto raiz, backend e frontend.

### Desenvolvimento

**Opção 1: Iniciar ambos em paralelo**

```bash
npm run dev
```

Isso inicia:
- Backend em http://localhost:5000
- Frontend em http://localhost:5173 (abrirá automaticamente)

**Opção 2: Iniciar separadamente**

Terminal 1 (Backend):
```bash
npm run dev-backend
```

Terminal 2 (Frontend):
```bash
npm run dev-frontend
```

## 📁 Estrutura do Projeto

```
markdown-ui/
├── backend/              # Server Express
│   ├── src/
│   │   ├── server.js     # Servidor principal
│   │   └── markdownReader.js  # Módulo de leitura de MD
│   └── package.json
│
├── frontend/             # Aplicação React
│   ├── src/
│   │   ├── components/   # Componentes React
│   │   ├── context/      # Context API
│   │   └── styles/       # CSS
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── package.json          # Script raiz
```

## 🔌 API Endpoints

### GET `/api/structure`
Retorna a estrutura completa de specs e changes em formato de árvore.

```bash
curl http://localhost:5000/api/structure
```

**Response:**
```json
{
  "specs": { /* árvore de specs */ },
  "changes": { /* árvore de changes */ }
}
```

### GET `/api/files/:filePath`
Retorna o conteúdo de um arquivo Markdown específico.

```bash
curl http://localhost:5000/api/files/api/authentication.md
```

**Response:**
```json
{
  "content": "# Autenticação\n\n...",
  "filename": "authentication.md",
  "path": "api/authentication.md"
}
```

### GET `/api/search?q=termo`
Busca por um termo em todos os arquivos.

```bash
curl "http://localhost:5000/api/search?q=autenticacao"
```

**Response:**
```json
{
  "query": "autenticacao",
  "count": 3,
  "results": [
    {
      "name": "autenticacao.md",
      "path": "api/autenticacao.md",
      "type": "api",
      "matchType": "filename"
    }
  ]
}
```

### GET `/api/tasks`
Retorna lista de todas as tarefas de todos os `tasks.md` encontrados nas changes, com estatísticas de progresso agregadas.

```bash
curl http://localhost:5000/api/tasks
```

**Query Parameters:**
- `status`: Filtrar por status (padrão: `all`)
  - `all`: Todas as tarefas
  - `completed`: Apenas tarefas completas
  - `pending`: Apenas tarefas pendentes
- `force`: Bypass de cache (padrão: `false`)
  - `true`: Relê todos os tasks.md, ignora cache

**Examples:**
```bash
# Todas as tarefas
curl http://localhost:5000/api/tasks

# Apenas tarefas completas
curl "http://localhost:5000/api/tasks?status=completed"

# Apenas tarefas pendentes
curl "http://localhost:5000/api/tasks?status=pending"

# Force refresh (sem cache)
curl "http://localhost:5000/api/tasks?force=true"
```

**Response:**
```json
{
  "tasks": [
    {
      "group": "1",
      "groupName": "Setup e Preparação Backend",
      "index": "1.1",
      "text": "Criar arquivo backend/src/tasksReader.js",
      "completed": false,
      "changeId": "tasks-monitor-ui",
      "filePath": "/workspaces/sdd-project/openspec/changes/tasks-monitor-ui/tasks.md"
    }
  ],
  "stats": {
    "total": 89,
    "completed": 45,
    "completion": 0.51,
    "byChange": {
      "tasks-monitor-ui": {
        "total": 89,
        "completed": 45,
        "completion": 0.51
      }
    },
    "byGroup": {
      "1": { "total": 5, "completed": 5, "completion": 1 },
      "2": { "total": 8, "completed": 6, "completion": 0.75 }
    }
  }
}
```

## 📝 Adicionando Specs

Para que o Markdown UI Viewer reconheça seus arquivos, coloque-os nos seguintes diretórios:

- **Specs:** `/workspaces/sdd-project/openspec/specs/`
- **Changes:** `/workspaces/sdd-project/openspec/changes/`

Exemplo:
```
openspec/
├── specs/
│   ├── api/
│   │   ├── autenticacao.md
│   │   └── usuarios.md
│   └── database/
│       └── schema.md
│
└── changes/
    └── CHANGELOG.md
```

O viewer será capaz de ler recursivamente todos os diretórios e arquivos `.md`.

## 🎨 Customização

### Cores Principais

Os temas podem ser customizados editando os arquivos CSS em `frontend/src/styles/`:

```css
/* Cor primária (azul) */
--primary: #667eea;

/* Cor secundária (roxo) */
--secondary: #764ba2;
```

### Markdown Styles

Os estilos de renderização Markdown estão em `frontend/src/styles/MarkdownRenderer.css`.

## 🧪 Testing

### Backend

Testar o servidor:
```bash
npm run dev-backend &
curl http://localhost:5000/health
```

### Frontend

Testar conexão com API (abrir console do navegador):
```javascript
fetch('/api/structure').then(r => r.json()).then(console.log)
```

## 🐛 Troubleshooting

### Porta 5000 já em uso

Edite `backend/src/server.js`:
```javascript
const PORT = process.env.PORT || 3000; // Mude para outra porta
```

### Porta 5173 já em uso

Edite `frontend/vite.config.js`:
```javascript
server: {
  port: 3000,  // Mude para outra porta
}
```

### Módulos não encontrados

```bash
rm -rf node_modules backend/node_modules frontend/node_modules
npm run install-all
```

### CORS errors

Verifique se o backend está rodando em http://localhost:5000. O vite proxy deve rotear `/api` automaticamente.

## 📦 Build para Produção

```bash
npm run build
```

Isso gera a build do frontend em `frontend/dist/`.

## 📄 Licença

MIT

## 🤝 Contribuindo

Este projeto foi desenvolvido seguindo o workflow OpenSpec. Para contribuições:

1. Crie uma proposta com `/opsx:propose`
2. Implemente com `/opsx:apply`
3. Archive com `/opsx:archive`

---

**Desenvolvido com ❤️ para o projeto SDD OpenSpec**
