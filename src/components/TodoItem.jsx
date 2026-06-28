import { useState } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim() && editText !== todo.text) {
      onEdit(todo.id, editText);
    }
    setEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button className="todo-check" onClick={() => onToggle(todo.id)}>
        {todo.completed ? '✓' : ''}
      </button>
      {editing ? (
        <input
          className="todo-edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSave();
            if (e.key === 'Escape') {
              setEditText(todo.text);
              setEditing(false);
            }
          }}
          autoFocus
        />
      ) : (
        <span className="todo-text" onDoubleClick={() => setEditing(true)}>
          {todo.text}
        </span>
      )}
      <div className="todo-actions">
        <button className="todo-action-btn edit-btn" onClick={() => { setEditText(todo.text); setEditing(true); }} title="Edit">
          ✏️
        </button>
        <button className="todo-action-btn delete-btn" onClick={() => onDelete(todo.id)} title="Delete">
          🗑️
        </button>
      </div>
    </div>
  );
}
