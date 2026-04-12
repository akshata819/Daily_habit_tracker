import React, { useState } from 'react'
import './TodoForm.css'

export default function TodoForm({ onSubmit, isLoading }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (title.trim()) {
      await onSubmit(title, description)
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          placeholder="What do you need to do today?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isLoading}
          maxLength="255"
          required
        />
      </div>
      <div className="form-group">
        <textarea
          placeholder="Add description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          disabled={isLoading}
          rows="3"
          maxLength="500"
        />
      </div>
      <button type="submit" disabled={isLoading} className="btn btn-primary">
        {isLoading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  )
}
