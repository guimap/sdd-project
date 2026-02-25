import React from 'react';
import '../styles/TaskProgress.css';

const TaskProgress = ({ stats }) => {
  if (!stats) return null;

  const percentage = Math.round(stats.completion * 100);

  return (
    <div className="task-progress">
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`,
            backgroundColor: getProgressColor(percentage)
          }}
        />
      </div>
      <span className="progress-label">{stats.completed}/{stats.total}</span>
    </div>
  );
};

function getProgressColor(percentage) {
  if (percentage < 25) return '#ccc';
  if (percentage < 75) return '#ffc107';
  return '#28a745';
}

export default TaskProgress;
