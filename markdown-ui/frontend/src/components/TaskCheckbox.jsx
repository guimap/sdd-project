import React from 'react';
import '../styles/TaskCheckbox.css';

const TaskCheckbox = ({ completed }) => {
  return (
    <div className="task-checkbox">
      {completed ? (
        <span className="checkbox-icon checked">✓</span>
      ) : (
        <span className="checkbox-icon unchecked">☐</span>
      )}
    </div>
  );
};

export default TaskCheckbox;
