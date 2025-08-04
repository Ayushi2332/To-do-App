import React from 'react';
import ToDoItem from './ToDoItem';

function ToDoList({
  isCompleteScreen,
  allTodos,
  CompletedTodos,
  handleDeleteTodo,
  handleDeleteCompletedTodo,
  handleCompleted,
}) {
  return (
    <div className="todo-list">
      {!isCompleteScreen &&
        allTodos.map((item, index) => (
          <ToDoItem
            key={index}
            item={item}
            index={index}
            isCompleted={false}
            onDelete={handleDeleteTodo}
            onComplete={handleCompleted}
          />
        ))}

      {isCompleteScreen &&
        CompletedTodos.map((item, index) => (
          <ToDoItem
            key={index}
            item={item}
            index={index}
            isCompleted={true}
            onDelete={handleDeleteCompletedTodo}
          />
        ))}
    </div>
  );
}

export default ToDoList;
