import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCheckCircle, 
  faCircle, 
  faCalendar,
  faArrowLeft,
  faTrash,
  faEdit
} from '@fortawesome/free-solid-svg-icons';
import './TaskDetail.css';

const TaskDetail = ({ tasks, setTasks }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find(t => t.id === parseInt(id));

  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      setTasks(tasks.filter(t => t.id !== parseInt(id)));
      navigate('/');
    }
  };

  const handleToggleComplete = () => {
    setTasks(tasks.map(t => 
      t.id === parseInt(id) 
        ? { ...t, completed: !t.completed }
        : t
    ));
  };

  if (!task) {
    return (
      <div className="task-detail-not-found">
        <h2>Tarea no encontrada</h2>
        <p>La tarea que buscas no existe o ha sido eliminada.</p>
        <Link to="/" className="btn btn-primary">
          <FontAwesomeIcon icon={faArrowLeft} />
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="task-detail">
      <div className="task-detail-header">
        <Link to="/" className="back-button">
          <FontAwesomeIcon icon={faArrowLeft} />
          Volver
        </Link>
        <div className="task-detail-actions">
          <button 
            className={`btn btn-status ${task.completed ? 'btn-completed' : 'btn-pending'}`}
            onClick={handleToggleComplete}
          >
            <FontAwesomeIcon icon={task.completed ? faCheckCircle : faCircle} />
            {task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
          </button>
          <button 
            className="btn btn-danger"
            onClick={handleDelete}
          >
            <FontAwesomeIcon icon={faTrash} />
            Eliminar
          </button>
        </div>
      </div>

      <div className="task-detail-card">
        <div className="task-detail-status-badge">
          <span className={`status-badge ${task.completed ? 'completed' : 'pending'}`}>
            {task.completed ? '✓ Completada' : '○ Pendiente'}
          </span>
        </div>

        <h1 className="task-detail-title">{task.title}</h1>

        <div className="task-detail-meta">
          <span className="meta-item">
            <FontAwesomeIcon icon={faCalendar} />
            <span>
              Creada: {new Date(task.creationDate).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </span>
        </div>

        <div className="task-detail-description">
          <h3>Descripción</h3>
          <p>{task.description || 'Sin descripción disponible'}</p>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;