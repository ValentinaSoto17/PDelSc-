import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSave, 
  faTimes,
  faCheckCircle,
  faCircle
} from '@fortawesome/free-solid-svg-icons';
import './TaskForm.css';

const TaskForm = ({ tasks, setTasks }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    completed: false,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Limpiar error del campo cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'El título es obligatorio';
    } else if (formData.title.length < 3) {
      newErrors.title = 'El título debe tener al menos 3 caracteres';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es obligatoria';
    } else if (formData.description.length < 10) {
      newErrors.description = 'La descripción debe tener al menos 10 caracteres';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const newTask = {
      id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
      ...formData,
      creationDate: new Date().toLocaleDateString('en-CA'), // AAAA-MM-DD en hora local
    };

    setTasks([...tasks, newTask]);
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="task-form-container">
      <div className="task-form-card">
        <h2 className="task-form-title">
          <span className="form-icon">➕</span>
          Crear Nueva Tarea
        </h2>

        <form onSubmit={handleSubmit} className="task-form">
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Título *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={`form-input ${errors.title ? 'input-error' : ''}`}
              placeholder="Ingresa el título de la tarea"
              maxLength="100"
            />
            {errors.title && (
              <span className="error-message">{errors.title}</span>
            )}
            <span className="character-count">
              {formData.title.length}/100
            </span>
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Descripción *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className={`form-textarea ${errors.description ? 'input-error' : ''}`}
              placeholder="Describe la tarea en detalle"
              rows="5"
              maxLength="500"
            />
            {errors.description && (
              <span className="error-message">{errors.description}</span>
            )}
            <span className="character-count">
              {formData.description.length}/500
            </span>
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="completed"
                checked={formData.completed}
                onChange={handleChange}
              />
              <span className="checkbox-custom">
                <FontAwesomeIcon icon={formData.completed ? faCheckCircle : faCircle} />
              </span>
              <span className="checkbox-text">
                {formData.completed ? 'Tarea completada' : 'Tarea pendiente'}
              </span>
            </label>
          </div>

          <div className="form-actions">
            <button type="button" onClick={handleCancel} className="btn btn-secondary">
              <FontAwesomeIcon icon={faTimes} />
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              <FontAwesomeIcon icon={faSave} />
              Guardar Tarea
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;