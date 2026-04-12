import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const todoService = {
  getTodos: async (completed = null) => {
    const params = {}
    if (completed !== null) {
      params.completed = completed
    }
    const response = await apiClient.get('/todos', { params })
    return response.data
  },

  getTodo: async (id) => {
    const response = await apiClient.get(`/todos/${id}`)
    return response.data
  },

  createTodo: async (title, description = '') => {
    const response = await apiClient.post('/todos', {
      title,
      description: description || null,
    })
    return response.data
  },

  updateTodo: async (id, updates) => {
    const response = await apiClient.patch(`/todos/${id}`, updates)
    return response.data
  },

  deleteTodo: async (id) => {
    await apiClient.delete(`/todos/${id}`)
  },

  toggleTodo: async (id, completed) => {
    return todoService.updateTodo(id, { completed })
  },
}
