import fs from 'fs';
import path from 'path';

/**
 * TasksReader - Módulo para extrair e parsear tarefas de arquivos tasks.md
 * Suporta cache com TTL e fornece métodos para aggregação de ststistics
 */
class TasksReader {
  constructor(specsPath, changesPath) {
    this.specsPath = specsPath;
    this.changesPath = changesPath;
    this.cache = {};
    this.cacheTimestamp = {};
    this.cacheValidityMs = 30000; // 30 segundos
  }

  /**
   * Verifica se cache está válido para uma chave
   */
  isCacheValid(key) {
    const timestamp = this.cacheTimestamp[key];
    if (!timestamp) return false;
    return Date.now() - timestamp < this.cacheValidityMs;
  }

  /**
   * Lê arquivo tasks.md e extrai tarefas
   */
  readTasksFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      return this.parseTasksContent(content, filePath);
    } catch (err) {
      console.error(`[TasksReader] Erro ao ler ${filePath}:`, err.message);
      return [];
    }
  }

  /**
   * Parseia conteúdo de tasks.md: extrai grupos e tarefas
   */
  parseTasksContent(content, filePath) {
    const tasks = [];
    const lines = content.split('\n');
    let currentGroup = null;
    let currentGroupNum = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Detectar grupo (## 1. Nome do Grupo)
      const groupMatch = line.match(/^##\s+(\d+)\.\s+(.+)$/);
      if (groupMatch) {
        currentGroupNum = groupMatch[1];
        currentGroup = groupMatch[2].trim();
        continue;
      }

      // Detectar tarefa (- [x/] index. descrição)
      const taskMatch = line.match(/^-\s+\[([ x])\]\s+(\d+\.\d+)\s+(.+)$/i);
      if (taskMatch) {
        const completed = taskMatch[1].toLowerCase() === 'x';
        const index = taskMatch[2].trim();
        const description = taskMatch[3].trim();

        tasks.push({
          group: currentGroupNum,
          groupName: currentGroup,
          index,
          text: description,
          completed,
          filePath,
          changeId: this.extractChangeId(filePath),
        });
      }
    }

    return tasks;
  }

  /**
   * Extrai o ID da change a partir do caminho do arquivo
   * Ex: .../openspec/changes/change-name/... → "change-name"
   */
  extractChangeId(filePath) {
    const match = filePath.match(/\/changes\/([^\/]+)\//);
    return match ? match[1] : 'unknown';
  }

  /**
   * Lê tasks.md de uma change específica com cache
   */
  readTasks(changeId) {
    const tasksPath = path.join(this.changesPath, changeId, 'tasks.md');

    // Verificar cache
    if (this.isCacheValid(changeId)) {
      return this.cache[changeId];
    }

    // Ler arquivo
    const tasks = this.readTasksFile(tasksPath);

    // Atualizar cache
    this.cache[changeId] = tasks;
    this.cacheTimestamp[changeId] = Date.now();

    return tasks;
  }

  /**
   * Obtém todas as tarefas de todas as changes
   */
  getAllTasks() {
    const allTasks = [];
    const messages = [];

    try {
      // Varrer todos os diretórios em changesPath
      const items = fs.readdirSync(this.changesPath);

      for (const item of items) {
        const itemPath = path.join(this.changesPath, item);
        const stats = fs.statSync(itemPath);

        if (!stats.isDirectory()) continue;
        if (item === 'archive') continue; // Ignorar pasta de arquivo

        // Procurar tasks.md recursivamente
        const tasks = this.findTasksInChange(itemPath, item);
        allTasks.push(...tasks);
      }
    } catch (err) {
      messages.push(`Erro ao varrer changes: ${err.message}`);
    }

    return { tasks: allTasks, messages };
  }

  /**
   * Procura tasks.md em uma change (recursivamente)
   */
  findTasksInChange(changePath, changeId) {
    const tasks = [];

    try {
      const items = fs.readdirSync(changePath);

      for (const item of items) {
        const itemPath = path.join(changePath, item);
        const stats = fs.statSync(itemPath);

        if (stats.isFile() && item === 'tasks.md') {
          const fileTasks = this.readTasksFile(itemPath);
          tasks.push(...fileTasks);
        } else if (stats.isDirectory() && item !== 'node_modules' && item !== '.git') {
          // Recursão
          const subTasks = this.findTasksInChange(itemPath, changeId);
          tasks.push(...subTasks);
        }
      }
    } catch (err) {
      console.error(`[TasksReader] Erro ao procurar tasks em ${changePath}:`, err.message);
    }

    return tasks;
  }

  /**
   * Computa estatísticas de um array de tarefas
   */
  computeStats(tasks) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const completion = total > 0 ? completed / total : 0;

    return {
      total,
      completed,
      completion: Number(completion.toFixed(2)),
    };
  }

  /**
   * Computa estatísticas agregadas por change
   */
  computeStatsByChange(allTasks) {
    const byChange = {};

    for (const task of allTasks) {
      const changeId = task.changeId;
      if (!byChange[changeId]) {
        byChange[changeId] = [];
      }
      byChange[changeId].push(task);
    }

    // Converter para stats
    const stats = {};
    for (const [changeId, tasks] of Object.entries(byChange)) {
      stats[changeId] = this.computeStats(tasks);
    }

    return stats;
  }

  /**
   * Computa estatísticas agregadas por grupo
   */
  computeStatsByGroup(allTasks) {
    const byGroup = {};

    for (const task of allTasks) {
      const group = task.group;
      if (!byGroup[group]) {
        byGroup[group] = [];
      }
      byGroup[group].push(task);
    }

    // Converter para stats
    const stats = {};
    for (const [group, tasks] of Object.entries(byGroup)) {
      stats[group] = this.computeStats(tasks);
    }

    return stats;
  }

  /**
   * Limpa o cache manualmente
   */
  clearCache() {
    this.cache = {};
    this.cacheTimestamp = {};
  }
}

export default TasksReader;
