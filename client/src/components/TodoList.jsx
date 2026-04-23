import TodoItem from './TodoItem';

const EMPTY_MESSAGES = {
  all:       { icon: '📭', text: 'No todos yet. Add one above!' },
  active:    { icon: '🎉', text: 'All done! No active todos.' },
  completed: { icon: '📋', text: 'Nothing completed yet. Keep going!' },
};

export default function TodoList({ todos, loading, filter, onToggle, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="loading-state" aria-live="polite" aria-busy="true">
        <div className="spinner" role="status" aria-label="Loading todos">
          <div className="spinner-ring"></div>
        </div>
        <p className="loading-text">Loading todos…</p>
      </div>
    );
  }

  if (todos.length === 0) {
    const { icon, text } = EMPTY_MESSAGES[filter] || EMPTY_MESSAGES.all;
    return (
      <div className="empty-state" aria-live="polite">
        <span className="empty-icon" aria-hidden="true">{icon}</span>
        <p className="empty-text">{text}</p>
      </div>
    );
  }

  return (
    <div className="todo-list" role="list" aria-label="Todo items">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
