export const API_BASE_URL = 'http://localhost:3000/v1'

export const defaultHeaders = {
  'Content-Type': 'application/json'
}

export const getAuthHeaders = () => {
  const token = localStorage.getItem('token')
  return {
    ...defaultHeaders,
    ...(token && { Authorization: `Bearer ${token}` })
  }
}
