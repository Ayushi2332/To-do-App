import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import ToDoList from './components/ToDoList';

function App() {
  const [isCompleteScreen, setIsCompleteScreen] = useState(false);
  const [allTodos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [CompletedTodos, setCompletedTodos] = useState([]);

  const handleAddTodo = () => {
    if (!newTitle || !newDescription) return;

    let newTodoItem = {
      title: newTitle,
      description: newDescription,
    };

    let updatedTodoArr = [...allTodos, newTodoItem];
    setTodos(updatedTodoArr);
    localStorage.setItem('todolist', JSON.stringify(updatedTodoArr));
    setNewTitle('');
    setNewDescription('');
  };

  const handleDeleteTodo = (index) => {
    const reducedTodos = allTodos.filter((_, i) => i !== index);
    setTodos(reducedTodos);
    localStorage.setItem('todolist', JSON.stringify(reducedTodos));
  };

  const handleDeleteCompletedTodo = (index) => {
    const reducedCompleted = CompletedTodos.filter((_, i) => i !== index);
    setCompletedTodos(reducedCompleted);
    localStorage.setItem('completedTodos', JSON.stringify(reducedCompleted));
  };

  const handleCompleted = (index) => {
    let now = new Date();
    let CompletedOn = `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()} at ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;

    let completedItem = {
      ...allTodos[index],
      CompletedOn,
    };

    let updatedCompletedArr = [...CompletedTodos, completedItem];
    setCompletedTodos(updatedCompletedArr);
    localStorage.setItem('completedTodos', JSON.stringify(updatedCompletedArr));

    let reducedTodos = allTodos.filter((_, i) => i !== index);
    setTodos(reducedTodos);
    localStorage.setItem('todolist', JSON.stringify(reducedTodos));
  };

  useEffect(() => {
    let savedTodo = JSON.parse(localStorage.getItem('todolist'));
    let savedCompleted = JSON.parse(localStorage.getItem('completedTodos'));
    if (savedTodo) setTodos(savedTodo);
    if (savedCompleted) setCompletedTodos(savedCompleted);
  }, []);

  return (
    <div className="App">
      <Header />
      <div className="todo-wrapper">
        <div className="todo-input">
          <div className="todo-input-item">
            <label>Title</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="What is the task title?"
            />
          </div>
          <div className="todo-input-item">
            <label>Description</label>
            <input
              type="text"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="What is the task description?"
            />
          </div>
          <div className="todo-input-item">
            <button type="button" onClick={handleAddTodo} className="primaryBtn">
              Add
            </button>
          </div>
        </div>

        <div className="btn-area">
          <button
            className={`secondaryBtn ${!isCompleteScreen && 'active'}`}
            onClick={() => setIsCompleteScreen(false)}
          >
            Todo
          </button>
          <button
            className={`secondaryBtn ${isCompleteScreen && 'active'}`}
            onClick={() => setIsCompleteScreen(true)}
          >
            Completed
          </button>
        </div>

        <ToDoList
          isCompleteScreen={isCompleteScreen}
          allTodos={allTodos}
          CompletedTodos={CompletedTodos}
          handleDeleteTodo={handleDeleteTodo}
          handleDeleteCompletedTodo={handleDeleteCompletedTodo}
          handleCompleted={handleCompleted}
        />
      </div>
    </div>
  );
}

export default App;
