import React, { useState } from 'react'
import './TodoItem.css'

export default function TodoItem({ todo, onToggle, onDelete, onUpdate, isLoading }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)
  const [editDescription, setEditDescription] = useState(todo.description || '')

  const handleToggle = () => {
    onToggle(todo.id, !todo.completed)
  }

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this task?')) {
      onDelete(todo.id)
    }
  }

  const handleEditSubmit = async () => {
    if (editTitle.trim()) {
      await onUpdate(todo.id, {
        title: editTitle,
        description: editDescription || null,
      })
      setIsEditing(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          maxLength="255"
          className="edit-input"
        />
        <textarea
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          rows="2"
          maxLength="500"
          className="edit-description"
        />
        <div className="edit-actions">
          <button
            onClick={handleEditSubmit}
            disabled={isLoading}
            className="btn btn-small btn-success"
          >
            Save
          </button>
          <button
            onClick={() => {
              setIsEditing(false)
              setEditTitle(todo.title)
              setEditDescription(todo.description || '')
            }}
            disabled={isLoading}
            className="btn btn-small btn-secondary"
          >
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          disabled={isLoading}
          className="todo-checkbox"
        />
        <div className="todo-text">
          <h3 className="todo-title">{todo.title}</h3>
          {todo.description && <p className="todo-description">{todo.description}</p>}
          <span className="todo-date">{formatDate(todo.created_at)}</span>
        </div>
      </div>
      <div className="todo-actions">
        <button
          onClick={() => setIsEditing(true)}
          disabled={isLoading}
          className="btn btn-small btn-edit"
          title="Edit task"
        >
          ✎
        </button>
        <button
          onClick={handleDelete}
          disabled={isLoading}
          className="btn btn-small btn-danger"
          title="Delete task"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
