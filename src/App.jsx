import React, { useState, useEffect } from 'react';
import { TodoForm } from './components/TodoForm.jsx';
import { TodoItem } from './components/TodoItem.jsx';


export const App = () => {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (text) => {
    const newTodo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const handleToggleComplete = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  const handleSaveEdit = (id, newText) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, text: newText } : todo));
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div style={{ maxWidth: '400px', margin: '2rem auto', padding: '1rem', fontFamily: 'sans-serif' }}>
      <h2>Todo Master List</h2>
      
      <TodoForm onAddTodo={handleAddTodo} />

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggleComplete={handleToggleComplete}
            onSaveEdit={handleSaveEdit}
            onDeleteTodo={handleDeleteTodo}
          />
        ))}
      </ul>
      
      {todos.length === 0 && <p style={{ color: '#666' }}>No todos yet. Add one above!</p>}
    </div>
  );
};