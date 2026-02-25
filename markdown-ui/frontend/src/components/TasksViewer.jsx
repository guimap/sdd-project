import React, { useState, useEffect } from 'react';
import { useApi } from '../context/ApiContext';
import TaskProgress from './TaskProgress';
import TaskCheckbox from './TaskCheckbox';
import FullWidthViewer from './FullWidthViewer';
import '../styles/TasksViewer.css';

const TasksViewer = () => {
  const { tasks, taskStats, loadingTasks, errorTasks, fetchTasks, clearErrorTasks } = useApi();
  const [filterStatus, setFilterStatus] = useState('all');
  const [expandedChanges, setExpandedChanges] = useState(new Set());
  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const [showTaskDetail, setShowTaskDetail] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    fetchTasks(filterStatus);
  }, [filterStatus, fetchTasks]);

  const toggleChangeExpanded = (changeId) => {
    const newSet = new Set(expandedChanges);
    if (newSet.has(changeId)) {
      newSet.delete(changeId);
    } else {
      newSet.add(changeId);
    }
    setExpandedChanges(newSet);
  };

  const toggleGroupExpanded = (groupKey) => {
    const newSet = new Set(expandedGroups);
    if (newSet.has(groupKey)) {
      newSet.delete(groupKey);
    } else {
      newSet.add(groupKey);
    }
    setExpandedGroups(newSet);
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
    setShowTaskDetail(true);
  };

  const handleBackFromDetail = () => {
    setShowTaskDetail(false);
    setSelectedTask(null);
  };

  // Agrupar tarefas por change e depois por grupo
  const groupedByChange = {};
  tasks.forEach(task => {
    if (!groupedByChange[task.changeId]) {
      groupedByChange[task.changeId] = {};
    }
    if (!groupedByChange[task.changeId][task.group]) {
      groupedByChange[task.changeId][task.group] = [];
    }
    groupedByChange[task.changeId][task.group].push(task);
  });

  if (loadingTasks) {
    return (
      <div className="tasks-viewer loading">
        <div className="spinner">Carregando tarefas...</div>
      </div>
    );
  }

  if (errorTasks) {
    return (
      <div className="tasks-viewer error">
        <div className="error-banner">
          <p>{errorTasks}</p>
          <button onClick={() => { clearErrorTasks(); fetchTasks(filterStatus); }}>
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  if (loadingTasks) {
    return (
      <div className="tasks-viewer loading">
        <div className="spinner">Carregando tarefas...</div>
      </div>
    );
  }

  if (errorTasks) {
    return (
      <div className="tasks-viewer error">
        <div className="error-banner">
          <p>{errorTasks}</p>
          <button onClick={() => { clearErrorTasks(); fetchTasks(filterStatus); }}>
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  // Componente de lista
  const ListComponent = (
    <div className="tasks-viewer">
      <div className="tasks-header">
        <h2>Monitoramento de Tarefas</h2>
        {taskStats && (
          <div className="tasks-stats">
            <div className="stat">
              <strong>{taskStats.completed}/{taskStats.total}</strong>
              <span>Completas</span>
            </div>
            <div className="stat">
              <strong>{Math.round(taskStats.completion * 100)}%</strong>
              <span>Progresso</span>
            </div>
          </div>
        )}
      </div>

      <div className="filter-bar">
        <label>Filtrar:</label>
        <button
          className={filterStatus === 'all' ? 'active' : ''}
          onClick={() => setFilterStatus('all')}
        >
          Todas ({taskStats?.total || 0})
        </button>
        <button
          className={filterStatus === 'completed' ? 'active' : ''}
          onClick={() => setFilterStatus('completed')}
        >
          Completas ({taskStats?.completed || 0})
        </button>
        <button
          className={filterStatus === 'pending' ? 'active' : ''}
          onClick={() => setFilterStatus('pending')}
        >
          Pendentes ({(taskStats?.total || 0) - (taskStats?.completed || 0)})
        </button>
      </div>

      <div className="tasks-list">
        {Object.entries(groupedByChange).map(([changeId, groupsObj]) => (
          <div key={changeId} className="change-block">
            <div
              className="change-header"
              onClick={() => toggleChangeExpanded(changeId)}
            >
              <span className={`chevron ${expandedChanges.has(changeId) ? 'open' : ''}`}>
                ▶
              </span>
              <h3>{changeId}</h3>
              {taskStats?.byChange?.[changeId] && (
                <TaskProgress stats={taskStats.byChange[changeId]} />
              )}
            </div>

            {expandedChanges.has(changeId) && (
              <div className="change-content">
                {Object.entries(groupsObj).map(([group, groupTasks]) => (
                  <div key={`${changeId}-${group}`} className="group-block">
                    <div
                      className="group-header"
                      onClick={() => toggleGroupExpanded(`${changeId}-${group}`)}
                    >
                      <span className={`chevron ${expandedGroups.has(`${changeId}-${group}`) ? 'open' : ''}`}>
                        ▶
                      </span>
                      <h4>
                        {group}. {groupTasks[0]?.groupName || 'Grupo'}
                      </h4>
                      <span className="group-count">
                        {groupTasks.filter(t => t.completed).length}/{groupTasks.length}
                      </span>
                    </div>

                    {expandedGroups.has(`${changeId}-${group}`) && (
                      <div className="group-tasks">
                        {groupTasks.map((task, idx) => (
                          <div
                            key={idx}
                            className="task-item"
                            onClick={() => handleTaskClick(task)}
                            style={{ cursor: 'pointer' }}
                          >
                            <TaskCheckbox completed={task.completed} />
                            <div className="task-content">
                              <span className="task-index">{task.index}</span>
                              <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                                {task.text}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {tasks.length === 0 && (
        <div className="empty-state">
          <p>Nenhuma tarefa encontrada</p>
        </div>
      )}
    </div>
  );

  // Componente de detalhe
  const DetailComponent = selectedTask ? (
    <div className="task-detail">
      <div className="task-detail-header">
        <span className={`task-status ${selectedTask.completed ? 'completed' : 'pending'}`}>
          {selectedTask.completed ? '✓' : '○'}
        </span>
        <h2>{selectedTask.index}</h2>
      </div>
      <div className="task-detail-body">
        <p className="task-description">{selectedTask.text}</p>
        <div className="task-metadata">
          <div className="metadata-item">
            <strong>Change:</strong> {selectedTask.changeId}
          </div>
          <div className="metadata-item">
            <strong>Grupo:</strong> {selectedTask.group}. {selectedTask.groupName}
          </div>
          <div className="metadata-item">
            <strong>Status:</strong> {selectedTask.completed ? 'Completa' : 'Pendente'}
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <FullWidthViewer
      showDetail={showTaskDetail}
      onBack={handleBackFromDetail}
      ListComponent={ListComponent}
      DetailComponent={DetailComponent}
      breadcrumbTitle={selectedTask ? `Tasks > ${selectedTask.changeId} > ${selectedTask.group}` : ''}
    />
  );
};

export default TasksViewer;
