import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faCircle, faCalendar } from '@fortawesome/free-solid-svg-icons';
import './TaskList.css';

const TaskList = ({ tasks }) => {
  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <h3>No hay tareas disponibles</h3>
        <p>¡Crea tu primera tarea!</p>
        <Link to="/crear" className="btn btn-primary">
          Crear Tarea
        </Link>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <Link to={`/tarea/${task.id}`} key={task.id} className="task-card">
          <div className="task-card-content">
            <div className="task-header">
              <h3 className="task-title">{task.title}</h3>
              <span className={`task-status ${task.completed ? 'completed' : 'pending'}`}>
                <FontAwesomeIcon icon={task.completed ? faCheckCircle : faCircle} />
                {task.completed ? 'Completada' : 'Pendiente'}
              </span>
            </div>
            <p className="task-description">{task.description}</p>
            <div className="task-meta">
              <span className="task-date">
                <FontAwesomeIcon icon={faCalendar} />
                {new Date(task.creationDate + 'T00:00:00').toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>
          <div className="task-card-arrow">
            <span>→</span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default TaskList;