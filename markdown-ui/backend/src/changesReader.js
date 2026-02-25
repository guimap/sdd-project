import fs from 'fs';
import path from 'path';
import TasksReader from './tasksReader.js';

class ChangesReader {
  constructor(changesPath, specsPath) {
    this.changesPath = changesPath;
    this.specsPath = specsPath;
    this.cache = {};
    this.cacheTimestamp = {};
    this.cacheValidityMs = 60000; // 1 minuto
    this.tasksReader = new TasksReader(specsPath, changesPath);
  }

  isCacheValid(key) {
    const ts = this.cacheTimestamp[key];
    if (!ts) return false;
    return Date.now() - ts < this.cacheValidityMs;
  }

  clearCache() {
    this.cache = {};
    this.cacheTimestamp = {};
  }

  readProposalFile(proposalPath) {
    try {
      return fs.readFileSync(proposalPath, 'utf8');
    } catch (err) {
      return null;
    }
  }

  parseProposal(content) {
    if (!content) return { title: null, summary: null };
    const lines = content.split('\n');
    let title = null;
    let summary = null;
    // title: first header '## ...'
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^##\s+(.*)$/);
      if (m) {
        title = m[1].trim();
        // summary: next non-empty paragraph after this header
        let j = i + 1;
        while (j < lines.length && lines[j].trim() === '') j++;
        if (j < lines.length) {
          summary = lines[j].trim();
        }
        break;
      }
    }
    return { title, summary };
  }

  listDeltaSpecs(changePath) {
    const specsDir = path.join(changePath, 'specs');
    const result = [];
    try {
      if (!fs.existsSync(specsDir)) return result;
      const items = fs.readdirSync(specsDir);
      for (const item of items) {
        const itemPath = path.join(specsDir, item);
        const stat = fs.statSync(itemPath);
        if (stat.isDirectory()) {
          const specFile = path.join(itemPath, 'spec.md');
          if (fs.existsSync(specFile)) {
            result.push({ name: item, path: path.relative(process.cwd(), specFile) });
          }
        }
      }
    } catch (err) {
      // ignore
    }
    return result;
  }

  inferStatusFromTasks(changeId) {
    try {
      const { tasks } = this.tasksReader.getAllTasks();
      const related = tasks.filter(t => t.changeId === changeId);
      if (related.length === 0) return 'unknown';
      const completed = related.filter(t => t.completed).length;
      return completed === related.length ? 'completed' : 'in-progress';
    } catch (err) {
      return 'unknown';
    }
  }

  getChangeDetail(changeId) {
    const changeDir = path.join(this.changesPath, changeId);
    const proposalPath = path.join(changeDir, 'proposal.md');
    const proposal = this.readProposalFile(proposalPath);
    const metadata = this.parseProposal(proposal);
    const specs = this.listDeltaSpecs(changeDir);
    const { tasks } = this.tasksReader.getAllTasks();
    const taskCount = tasks.filter(t => t.changeId === changeId).length;
    const status = this.inferStatusFromTasks(changeId);
    return { id: changeId, name: changeId, proposal, metadata, specs, taskCount, status };
  }

  getAllChanges() {
    const cacheKey = 'all';
    if (this.isCacheValid(cacheKey)) return this.cache[cacheKey];
    const result = [];
    try {
      const items = fs.readdirSync(this.changesPath);
      for (const item of items) {
        const itemPath = path.join(this.changesPath, item);
        const stat = fs.statSync(itemPath);
        if (!stat.isDirectory()) continue;
        if (item === 'archive') continue;
        const detail = this.getChangeDetail(item);
        result.push(detail);
      }
    } catch (err) {
      // return empty
    }
    this.cache[cacheKey] = result;
    this.cacheTimestamp[cacheKey] = Date.now();
    return result;
  }
}

export default ChangesReader;
