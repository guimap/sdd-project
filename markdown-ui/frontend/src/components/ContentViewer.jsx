import React from 'react';
import { useApi } from '../context/ApiContext';
import MarkdownRenderer from './MarkdownRenderer';
import '../styles/ContentViewer.css';

const ContentViewer = () => {
  const { selectedFile, loading } = useApi();

  if (!selectedFile) {
    return (
      <main className="content-viewer empty">
        <div className="empty-state">
          <h2>👈 Nenhum arquivo selecionado</h2>
          <p>Selecione um arquivo na barra lateral para visualizar</p>
        </div>
      </main>
    );
  }

  return (
    <main className="content-viewer">
      {loading ? (
        <div className="loading">⏳ Carregando...</div>
      ) : (
        <>
          <div className="file-header">
            <h2>{selectedFile.filename}</h2>
            <p className="file-path">{selectedFile.path}</p>
          </div>
          <MarkdownRenderer content={selectedFile.content} />
        </>
      )}
    </main>
  );
};

export default ContentViewer;
