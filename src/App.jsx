import React, { useState } from 'react';
import TextBox from './components/TextBox';
import List from './components/List';
import Filters from './components/Filters';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>CGTM</h1>
      <TextBox addTask={addTask} />
      <Filters filter={filter} setFilter={setFilter} />
      <List tasks={filteredTasks} toggleTask={toggleTask} deleteTask={deleteTask} />
      <p className="task-count">Total Tasks: {tasks.length}</p>
      {tasks.some(task => task.completed) && (
        <button onClick={clearCompleted}>Clear Completed</button>
      )}
    </div>
);
}
export default App;