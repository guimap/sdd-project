import React, { useState } from 'react';
import FileTree from './FileTree';
import SearchBar from './SearchBar';
import TasksViewer from './TasksViewer';
import ChangesetBrowser from './ChangesetBrowser';
import '../styles/Sidebar.css';

const Sidebar = ({ structure }) => {
  const [activeTab, setActiveTab] = useState('specs');

  return (
    <aside className="sidebar">
      <SearchBar />

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'specs' ? 'active' : ''}`}
          onClick={() => setActiveTab('specs')}
        >
          📝 Specs
        </button>
        <button
          className={`tab ${activeTab === 'changes' ? 'active' : ''}`}
          onClick={() => setActiveTab('changes')}
        >
          🔄 Changes
        </button>
        <button
          className={`tab ${activeTab === 'tasks' ? 'active' : ''}`}
          onClick={() => setActiveTab('tasks')}
        >
          ✓ Tasks
        </button>
      </div>

      <div className="file-tree-container">
        {activeTab === 'tasks' ? (
          <TasksViewer />
        ) : activeTab === 'changes' ? (
          <ChangesetBrowser />
        ) : structure ? (
          <FileTree files={structure.specs} prefix="specs" />
        ) : (
          <p className="loading">Carregando...</p>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
