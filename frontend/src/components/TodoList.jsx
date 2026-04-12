import React from 'react'
import TodoItem from './TodoItem'
import './TodoList.css'

export default function TodoList({ todos, onToggle, onDelete, onUpdate, isLoading, filter }) {
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'completed') return todo.completed
    if (filter === 'active') return !todo.completed
    return true
  })

  if (filteredTodos.length === 0) {
    return (
      <div className="todo-list empty">
        <div className="empty-state">
          <p>
            {filter === 'completed' && "No completed tasks yet. Keep working!"}
            {filter === 'active' && "No active tasks. Great job! 🎉"}
            {!filter && "No tasks yet. Add one to get started!"}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="todo-list">
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
          isLoading={isLoading}
        />
      ))}
    </div>
  )
}
