import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SPECS_DIR = path.join(__dirname, '../../..', 'openspec', 'specs');
const CHANGES_DIR = path.join(__dirname, '../../..', 'openspec', 'changes');

class MarkdownReader {
  constructor() {
    this.cache = new Map();
  }

  /**
   * Lê arquivos recursivamente de um diretório
   */
  readFilesRecursively(dir, relativePath = '') {
    const files = [];
    try {
      if (!fs.existsSync(dir)) {
        return files;
      }

      const entries = fs.readdirSync(dir, { withFileTypes: true });

      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        const relativeFull = path.join(relativePath, entry.name);

        if (entry.isDirectory()) {
          files.push(...this.readFilesRecursively(fullPath, relativeFull));
        } else if (entry.isFile() && entry.name.endsWith('.md')) {
          files.push({
            name: entry.name,
            path: relativeFull,
            fullPath: fullPath,
            type: relativeFull.split(path.sep)[0] || 'root'
          });
        }
      }
    } catch (err) {
      console.error(`Erro ao ler diretório ${dir}:`, err.message);
    }

    return files;
  }

  /**
   * Obtém a estrutura completa de specs e changes
   */
  getStructure() {
    const cacheKey = 'structure';
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    const specs = this.readFilesRecursively(SPECS_DIR);
    const changes = this.readFilesRecursively(CHANGES_DIR);

    const structure = {
      specs: this.buildTree(specs),
      changes: this.buildTree(changes)
    };

    this.cache.set(cacheKey, structure);
    return structure;
  }

  /**
   * Constrói árvore hierárquica de arquivos
   */
  buildTree(files) {
    const tree = {};

    for (const file of files) {
      const parts = file.path.split(path.sep);
      let current = tree;

      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        const isLast = i === parts.length - 1;

        if (isLast) {
          if (!current.files) current.files = [];
          current.files.push({
            name: file.name,
            path: file.path,
            type: 'file'
          });
        } else {
          if (!current[part]) {
            current[part] = { type: 'folder' };
          }
          current = current[part];
        }
      }
    }

    return tree;
  }

  /**
   * Lê conteúdo de um arquivo específico
   */
  readFile(filename) {
    try {
      let fullPath = path.join(SPECS_DIR, filename);
      let isSpecs = true;

      if (!fs.existsSync(fullPath)) {
        fullPath = path.join(CHANGES_DIR, filename);
        isSpecs = false;
      }

      if (!fs.existsSync(fullPath)) {
        throw new Error('Arquivo não encontrado');
      }

      // Validação de segurança: path traversal
      const resolvedPath = path.resolve(fullPath);
      const baseDir = isSpecs ? path.resolve(SPECS_DIR) : path.resolve(CHANGES_DIR);

      if (!resolvedPath.startsWith(baseDir)) {
        throw new Error('Acesso negado: path traversal detectado');
      }

      const content = fs.readFileSync(fullPath, 'utf-8');
      return {
        content,
        filename: path.basename(fullPath),
        path: filename
      };
    } catch (err) {
      throw new Error(`Erro ao ler arquivo: ${err.message}`);
    }
  }

  /**
   * Busca por termos em todos os arquivos
   */
  search(query) {
    const specs = this.readFilesRecursively(SPECS_DIR);
    const changes = this.readFilesRecursively(CHANGES_DIR);
    const allFiles = [...specs, ...changes];

    const results = [];
    const lowerQuery = query.toLowerCase();

    for (const file of allFiles) {
      try {
        const content = fs.readFileSync(file.fullPath, 'utf-8');
        if (content.toLowerCase().includes(lowerQuery) || file.name.toLowerCase().includes(lowerQuery)) {
          results.push({
            name: file.name,
            path: file.path,
            type: file.type,
            matchType: file.name.toLowerCase().includes(lowerQuery) ? 'filename' : 'content'
          });
        }
      } catch (err) {
        // Ignorar erros ao ler arquivos durante busca
      }
    }

    return results;
  }

  /**
   * Limpa o cache
   */
  clearCache() {
    this.cache.clear();
  }
}

export default MarkdownReader;
