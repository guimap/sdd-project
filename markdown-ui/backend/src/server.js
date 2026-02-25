import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import MarkdownReader from './markdownReader.js';
import TasksReader from './tasksReader.js';
import ChangesReader from './changesReader.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const reader = new MarkdownReader();

// Caminhos para specs e changes (relativo ao workspace raiz)
const projectRoot = path.resolve(__dirname, '../../..');
const specsPath = path.join(projectRoot, 'openspec', 'specs');
const changesPath = path.join(projectRoot, 'openspec', 'changes');
const tasksReader = new TasksReader(specsPath, changesPath);
const changesReader = new ChangesReader(changesPath, specsPath);

// Middleware
app.use(cors());
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Healthcheck
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// GET /api/structure - Retorna árvore de specs e changes
app.get('/api/structure', (req, res) => {
  try {
    const structure = reader.getStructure();
    res.json(structure);
  } catch (err) {
    console.error('Erro ao obter estrutura:', err);
    res.status(500).json({ error: 'Erro ao obter estrutura de arquivos' });
  }
});

// GET /api/files/:filePath - Retorna conteúdo de arquivo específico
app.get('/api/files/:filePath(*)', (req, res) => {
  try {
    const filePath = req.params.filePath;

    if (!filePath) {
      return res.status(400).json({ error: 'Caminho de arquivo é obrigatório' });
    }

    const file = reader.readFile(filePath);
    res.json(file);
  } catch (err) {
    console.error('Erro ao ler arquivo:', err.message);
    if (err.message.includes('não encontrado')) {
      res.status(404).json({ error: 'Arquivo não encontrado' });
    } else if (err.message.includes('Acesso negado')) {
      res.status(403).json({ error: 'Acesso negado' });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
});

// GET /api/search - Busca por termo (em specs e tasks)
app.get('/api/search', (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.status(400).json({ error: 'Parâmetro q é obrigatório' });
    }

    if (query.length < 2) {
      return res.status(400).json({ error: 'Termo de busca deve ter no mínimo 2 caracteres' });
    }

    // Buscar em specs/markdown
    const specResults = reader.search(query);

    // Buscar em tasks
    const { tasks } = tasksReader.getAllTasks();
    const taskResults = tasks.filter(task => {
      const lowerQuery = query.toLowerCase();
      return (
        task.text.toLowerCase().includes(lowerQuery) ||
        task.changeId.toLowerCase().includes(lowerQuery) ||
        (task.groupName && task.groupName.toLowerCase().includes(lowerQuery))
      );
    }).map(task => ({
      type: 'task',
      name: task.index,
      path: `tasks://${task.changeId}/${task.group}/${task.text.substring(0, 50)}`,
      content: task.text,
      changeId: task.changeId,
      group: task.group
    }));

    res.json({
      query,
      count: specResults.length + taskResults.length,
      results: specResults,
      taskResults: taskResults,
      specs: specResults,
      tasks: taskResults
    });
  } catch (err) {
    console.error('Erro ao buscar:', err);
    res.status(500).json({ error: 'Erro ao executar busca' });
  }
});

// GET /api/tasks - Retorna todas as tarefas de todas as changes
app.get('/api/tasks', (req, res) => {
  try {
    const status = req.query.status; // all, completed, pending
    const force = req.query.force === 'true'; // força bypass de cache

    // Se force=true, limpa cache
    if (force) {
      tasksReader.clearCache();
    }

    // Obter todas as tarefas
    const { tasks, messages } = tasksReader.getAllTasks();

    // Filtrar por status se solicitado
    let filteredTasks = tasks;
    if (status === 'completed') {
      filteredTasks = tasks.filter(t => t.completed);
    } else if (status === 'pending') {
      filteredTasks = tasks.filter(t => !t.completed);
    }

    // Computar estatísticas
    const stats = {
      total: filteredTasks.length,
      ...tasksReader.computeStats(filteredTasks),
      byChange: tasksReader.computeStatsByChange(filteredTasks),
      byGroup: tasksReader.computeStatsByGroup(filteredTasks),
    };

    res.json({
      tasks: filteredTasks,
      stats,
      messages: messages.length > 0 ? messages : undefined,
    });
  } catch (err) {
    console.error('Erro ao obter tarefas:', err);
    res.status(500).json({
      error: 'Erro ao obter tarefas',
      message: err.message,
    });
  }
});

// GET /api/changes - Lista todas as changes (metadata compacta)
app.get('/api/changes', (req, res) => {
  try {
    const force = req.query.force === 'true';
    if (force) changesReader.clearCache();
    const changes = changesReader.getAllChanges();
    res.json({ count: changes.length, changes });
  } catch (err) {
    console.error('Erro ao listar changes:', err);
    res.status(500).json({ error: 'Erro ao listar changes' });
  }
});

// GET /api/changes/:changeId - Detalhe de uma change
app.get('/api/changes/:changeId', (req, res) => {
  try {
    const changeId = req.params.changeId;
    if (!changeId) return res.status(400).json({ error: 'changeId é obrigatório' });
    const detail = changesReader.getChangeDetail(changeId);
    if (!detail) return res.status(404).json({ error: 'Change não encontrada' });
    res.json(detail);
  } catch (err) {
    console.error('Erro ao obter detalhe da change:', err);
    res.status(500).json({ error: 'Erro ao obter detalhe da change' });
  }
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor Markdown UI rodando em http://localhost:${PORT}`);
  console.log(`📚 Estrutura de specs: openspec/specs/`);
  console.log(`📝 Estrutura de changes: openspec/changes/\n`);
});
