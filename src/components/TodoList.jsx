import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import TodoItem from './TodoItem.jsx';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchTodos = useCallback(async () => {
    try {
      const res = await fetch('/api/todos', {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      if (res.ok) setTodos(await res.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user.token]);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify({ text: text.trim() }),
    });
    if (res.ok) {
      const todo = await res.json();
      setTodos((prev) => [todo, ...prev]);
      setText('');
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    const res = await fetch(`/api/todos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    if (res.ok) {
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    }
  };

  const deleteTodo = async (id) => {
    const res = await fetch(`/api/todos/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${user.token}` },
    });
    if (res.ok) {
      setTodos((prev) => prev.filter((t) => t.id !== id));
    }
  };

  const editTodo = async (id, newText) => {
    if (!newText.trim()) return deleteTodo(id);
    const res = await fetch(`/api/todos/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`,
      },
      body: JSON.stringify({ text: newText.trim() }),
    });
    if (res.ok) {
      const updated = await res.json();
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    }
  };

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return (
    <div className="todo-page">
      <div className="todo-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
      </div>
      <div className="todo-container">
        <div className="todo-header">
          <h1>My Tasks</h1>
          <p className="todo-stats">
            {counts.active > 0
              ? `${counts.active} task${counts.active !== 1 ? 's' : ''} remaining`
              : todos.length > 0
              ? 'All done! 🎉'
              : 'No tasks yet'}
          </p>
        </div>

        <form onSubmit={addTodo} className="todo-input-group">
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={text}
            onChange={(e) => setText(e.target.value)}
            autoFocus
          />
          <button type="submit" className="todo-add-btn" disabled={!text.trim()}>
            Add
          </button>
        </form>

        {todos.length > 0 && (
          <div className="todo-filters">
            {['all', 'active', 'completed'].map((f) => (
              <button
                key={f}
                className={`filter-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
                <span className="filter-count">{counts[f]}</span>
              </button>
            ))}
          </div>
        )}

        <div className="todo-list">
          {loading ? (
            <div className="todo-empty"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <div className="todo-empty">
              {todos.length === 0 ? (
                <>
                  <span className="empty-icon">📋</span>
                  <p>Your task list is empty</p>
                  <span className="empty-hint">Add a task above to get started</span>
                </>
              ) : (
                <>
                  <span className="empty-icon">🎯</span>
                  <p>No {filter} tasks</p>
                </>
              )}
            </div>
          ) : (
            filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))
          )}
        </div>

        {todos.length > 0 && (
          <div className="todo-footer">
            <span>{counts.active} active</span>
            {counts.completed > 0 && (
              <button
                className="clear-btn"
                onClick={async () => {
                  const completed = todos.filter((t) => t.completed);
                  for (const t of completed) {
                    await fetch(`/api/todos/${t.id}`, {
                      method: 'DELETE',
                      headers: { Authorization: `Bearer ${user.token}` },
                    });
                  }
                  setTodos((prev) => prev.filter((t) => !t.completed));
                }}
              >
                Clear completed ({counts.completed})
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
