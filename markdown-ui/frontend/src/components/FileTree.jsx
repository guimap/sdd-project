import React, { useState } from 'react';
import { useApi } from '../context/ApiContext';
import FullWidthViewer from './FullWidthViewer';
import MarkdownRenderer from './MarkdownRenderer';
import '../styles/FileTree.css';

const FileTree = ({ files, prefix = '' }) => {
  const [expanded, setExpanded] = useState({});
  const { searchResults, fetchFile, selectedFile } = useApi();
  const [showFileDetail, setShowFileDetail] = useState(false);
  const [selectedFilePath, setSelectedFilePath] = useState(null);
  
  const filesToShow = searchResults || files;

  const handleToggle = (path) => {
    setExpanded(prev => ({
      ...prev,
      [path]: !prev[path]
    }));
  };

  const handleFileClick = (path) => {
    setSelectedFilePath(path);
    setShowFileDetail(true);
    fetchFile(path);
  };

  const handleBackFromDetail = () => {
    setShowFileDetail(false);
    setSelectedFilePath(null);
  };

  const renderNode = (node, path = '') => {
    if (Array.isArray(node)) {
      return node.map((item, idx) => renderNode(item, path));
    }

    if (node.files) {
      return (
        <ul key={path}>
          {node.files.map((file, idx) => (
            <li key={`${path}-file-${idx}`}  className="file-item">
              <button
                onClick={() => handleFileClick(file.path)}
                className="file-button"
              >
                📄 {file.name}
              </button>
            </li>
          ))}
        </ul>
      );
    }

    if (node.type === 'folder') {
      const keys = Object.keys(node).filter(k => k !== 'type');
      return (
        <div key={path}>
          {keys.map(key => (
            <div key={`${path}-${key}`} className="folder-item">
              <button
                className="folder-button"
                onClick={() => handleToggle(`${path}-${key}`)}
              >
                {expanded[`${path}-${key}`] ? '▼' : '▶'} 📁 {key}
              </button>
              {expanded[`${path}-${key}`] && (
                <div className="folder-content">
                  {renderNode(node[key], `${path}-${key}`)}
                </div>
              )}
            </div>
          ))}
        </div>
      );
    }

    return null;
  };

  // Componente de lista
  const ListComponent = <div className="file-tree">{renderNode(files)}</div>;

  // Componente de detalhe
  const DetailComponent = selectedFile ? (
    <div className="file-detail">
      <div className="file-detail-header">
        <h2>📄 {selectedFile.name}</h2>
        <div className="file-path">{selectedFilePath}</div>
      </div>
      <div className="file-detail-content">
        {selectedFile.content && (
          <MarkdownRenderer content={selectedFile.content} />
        )}
      </div>
    </div>
  ) : null;

  return (
    <FullWidthViewer
      showDetail={showFileDetail}
      onBack={handleBackFromDetail}
      ListComponent={ListComponent}
      DetailComponent={DetailComponent}
      breadcrumbTitle={selectedFilePath ? `Specs > ${selectedFilePath}` : ''}
    />
  );
};

export default FileTree;
