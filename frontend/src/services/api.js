import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
})

// Process API
export const processAPI = {
  // Get all processes with filtering and pagination
  getProcesses: (params = {}) => {
    return api.get('/processes', { params })
  },

  // Get process by ID
  getProcess: (id) => {
    return api.get(`/processes/${id}`)
  },

  // Get steps for a process
  getProcessSteps: (id) => {
    return api.get(`/processes/${id}/steps`)
  },

  // Retry failed process
  retryProcess: (id) => {
    return api.post(`/processes/${id}/retry`)
  },

  // Create new process
  createProcess: (processData) => {
    return api.post('/processes', processData)
  }
}

// Error API
export const errorAPI = {
  // Get all errors with filtering
  getErrors: (params = {}) => {
    return api.get('/errors', { params })
  },

  // Get errors by correlation ID
  getErrorsByCorrelationId: (correlationId) => {
    return api.get(`/errors/correlation/${correlationId}`)
  }
}

// Statistics API
export const statisticsAPI = {
  // Get process statistics
  getStatistics: () => {
    return api.get('/statistics')
  }
}

// Health check
export const healthAPI = {
  check: () => {
    return api.get('/health')
  }
}

export default api