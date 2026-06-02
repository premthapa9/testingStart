import React, { useState } from 'react';

export const TodoItem = ({ todo, onToggleComplete, onSaveEdit, onDeleteTodo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (!editText.trim()) return;
    onSaveEdit(todo.id, editText.trim());
    setIsEditing(false);
  };

  return (
    <li style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px', borderBottom: '1px solid #eee', gap: '8px' }}>
      {isEditing ? (
        <div style={{ display: 'flex', gap: '4px', flexGrow: 1 }}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            aria-label="Edit todo input"
            style={{ flexGrow: 1, padding: '4px' }}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexGrow: 1 }}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => onToggleComplete(todo.id)}
              aria-label={`Toggle ${todo.text}`}
            />
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={() => onDeleteTodo(todo.id)} style={{ color: 'red' }}>Delete</button>
          </div>
        </>
      )}
    </li>
  );
};