import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

const API = '/api/todos';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingTodo, setEditingTodo] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(API);
      if (!res.ok) throw new Error('Failed to load todos. Is the server running?');
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (title, description) => {
    try {
      setError(null);
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) throw new Error('Failed to add todo');
      const data = await res.json();
      setTodos((prev) => [data, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  const updateTodo = async (id, updates) => {
    try {
      setError(null);
      const res = await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error('Failed to update todo');
      const data = await res.json();
      setTodos((prev) => prev.map((t) => (t._id === id ? data : t)));
      setEditingTodo(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      setError(null);
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete todo');
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleTodo = (id, completed) => updateTodo(id, { completed });

  const filtered = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="app">
      <Navbar />

      <main className="main">
        <div className="container">

          <TodoForm
            onAdd={addTodo}
            onUpdate={updateTodo}
            editingTodo={editingTodo}
            onCancelEdit={() => setEditingTodo(null)}
          />

          {error && (
            <div className="error-banner" role="alert">
              <span>⚠ {error}</span>
              <button className="error-close" onClick={() => setError(null)} aria-label="Dismiss error">✕</button>
            </div>
          )}

          <div className="toolbar">
            <p className="stats-text">
              <span className="stats-count">{completedCount}</span> of{' '}
              <span className="stats-count">{todos.length}</span> completed
            </p>

            <div className="filters" role="group" aria-label="Filter todos">
              {['all', 'active', 'completed'].map((f) => (
                <button
                  key={f}
                  className={`filter-btn${filter === f ? ' active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <TodoList
            todos={filtered}
            loading={loading}
            filter={filter}
            onToggle={toggleTodo}
            onEdit={setEditingTodo}
            onDelete={deleteTodo}
          />

        </div>
      </main>
    </div>
  );
}
