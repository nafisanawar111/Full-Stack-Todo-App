import { useState, useEffect, useRef } from 'react';

export default function TodoForm({ onAdd, onUpdate, editingTodo, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const titleRef = useRef(null);

  useEffect(() => {
    if (editingTodo) {
      setTitle(editingTodo.title);
      setDescription(editingTodo.description || '');
      titleRef.current?.focus();
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editingTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    if (editingTodo) {
      onUpdate(editingTodo._id, {
        title: trimmedTitle,
        description: description.trim(),
      });
    } else {
      onAdd(trimmedTitle, description.trim());
      setTitle('');
      setDescription('');
      titleRef.current?.focus();
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    onCancelEdit();
  };

  const isEditing = Boolean(editingTodo);

  return (
    <section className={`todo-form-card${isEditing ? ' editing' : ''}`} aria-label={isEditing ? 'Edit todo' : 'Add new todo'}>
      <h2 className="form-heading">
        {isEditing ? (
          <>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            Edit Todo
          </>
        ) : (
          <>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add New Todo
          </>
        )}
      </h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label className="form-label" htmlFor="todo-title">Title <span aria-hidden="true">*</span></label>
          <input
            ref={titleRef}
            id="todo-title"
            type="text"
            className="form-input"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            autoFocus={!isEditing}
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="todo-desc">Description <span className="optional">(optional)</span></label>
          <input
            id="todo-desc"
            type="text"
            className="form-input"
            placeholder="Add a description…"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={200}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={!title.trim()}>
            {isEditing ? 'Update Todo' : 'Add Todo'}
          </button>
          {isEditing && (
            <button type="button" className="btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
