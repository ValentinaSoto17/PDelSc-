import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import TaskList from './components/TaskList';
import TaskDetail from './components/TaskDetail';
import TaskForm from './components/TaskForm';
import { initialTasks } from './tasksData';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    // Cargar tareas desde localStorage
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Cargar preferencia de tema desde localStorage
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : false;
  });

  // Guardar tareas en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Guardar preferencia de tema
  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <Router>
      <Routes>
        {/* Layout es la ruta padre: sus hijas se muestran en el <Outlet /> */}
        <Route element={<Layout isDarkMode={isDarkMode} toggleTheme={toggleTheme} />}>
          <Route path="/" element={<TaskList tasks={tasks} />} />
          <Route
            path="/tarea/:id"
            element={<TaskDetail tasks={tasks} setTasks={setTasks} />}
          />
          <Route
            path="/crear"
            element={<TaskForm tasks={tasks} setTasks={setTasks} />}
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;