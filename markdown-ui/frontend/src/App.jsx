import React, { useEffect, useState } from 'react';
import { ApiProvider, useApi } from './context/ApiContext';
import Sidebar from './components/Sidebar';
import ContentViewer from './components/ContentViewer';
import './styles/App.css';

const AppContent = () => {
  const { fetchStructure, structure, error, clearError } = useApi();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    fetchStructure();
  }, [fetchStructure]);

  return (
    <div className="app">
      <header className="app-header">
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Alternar sidebar"
        >
          ☰
        </button>
        <h1>📚 Markdown UI Viewer</h1>
        <p>Visualize suas specs e changes em markdown</p>
      </header>

      {error && (
        <div className="error-banner">
          <p>{error}</p>
          <button onClick={clearError}>✕</button>
        </div>
      )}

      <div className="app-container">
        {sidebarOpen && <Sidebar structure={structure} />}
        <ContentViewer />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ApiProvider>
      <AppContent />
    </ApiProvider>
  );
}
