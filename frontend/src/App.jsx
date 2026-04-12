import React, { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import { todoService } from './api/todoService'
import './App.css'

export default function App() {
  const [todos, setTodos] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await todoService.getTodos()
      setTodos(data)
    } catch (err) {
      console.error('Failed to fetch todos:', err)
      setError('Failed to load tasks. Please make sure the backend is running.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddTodo = async (title, description) => {
    try {
      setIsLoading(true)
      setError(null)
      const newTodo = await todoService.createTodo(title, description)
      setTodos([newTodo, ...todos])
    } catch (err) {
      console.error('Failed to create todo:', err)
      setError('Failed to add task. Please try again.')
      setIsLoading(false)
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleTodo = async (id, completed) => {
    try {
      setError(null)
      const updatedTodo = await todoService.toggleTodo(id, completed)
      setTodos(todos.map((todo) => (todo.id === id ? updatedTodo : todo)))
    } catch (err) {
      console.error('Failed to toggle todo:', err)
      setError('Failed to update task. Please try again.')
    }
  }

  const handleDeleteTodo = async (id) => {
    try {
      setError(null)
      await todoService.deleteTodo(id)
      setTodos(todos.filter((todo) => todo.id !== id))
    } catch (err) {
      console.error('Failed to delete todo:', err)
      setError('Failed to delete task. Please try again.')
    }
  }

  const handleUpdateTodo = async (id, updates) => {
    try {
      setError(null)
      const updatedTodo = await todoService.updateTodo(id, updates)
      setTodos(todos.map((todo) => (todo.id === id ? updatedTodo : todo)))
    } catch (err) {
      console.error('Failed to update todo:', err)
      setError('Failed to update task. Please try again.')
    }
  }

  const completedCount = todos.filter((todo) => todo.completed).length
  const activeCount = todos.filter((todo) => !todo.completed).length

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>📋 Daily Habit Tracker</h1>
          <p className="subtitle">Stay organized and productive</p>
        </header>

        {error && <div className="error-message">{error}</div>}

        <TodoForm onSubmit={handleAddTodo} isLoading={isLoading} />

        <div className="filter-section">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({todos.length})
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active ({activeCount})
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed ({completedCount})
          </button>
        </div>

        {isLoading && todos.length === 0 ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
            onUpdate={handleUpdateTodo}
            isLoading={isLoading}
            filter={filter}
          />
        )}

        <footer className="app-footer">
          <p>Built with React • Stay consistent, build habits!</p>
        </footer>
      </div>
    </div>
  )
}
