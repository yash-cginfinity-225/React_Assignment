import React from 'react';
import ListElement from './ListElement';

function List({ tasks, toggleTask, deleteTask }) {
  if (tasks.length === 0) return <p>No tasks to show.</p>;

  return (
    <ul>
      {tasks.map(task => (
        <ListElement
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default List;