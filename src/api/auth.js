import { API_BASE_URL, defaultHeaders } from '@/config/api'

export const login = async (email, contrasena) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    headers: defaultHeaders,
    body: JSON.stringify({ email, contrasena })
  })

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Usuario no registrado')
    }
    throw new Error('Error al iniciar sesión')
  }

  const data = await response.json()
  return data
}

export const register = async (nombre, apellidos, email, contrasena) => {
  const response = await fetch(`${API_BASE_URL}/registro`, {
    method: 'POST',
    headers: defaultHeaders,
    body: JSON.stringify({ nombre, apellidos, email, contrasena })
  })

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error('El email ya está registrado')
    }
    throw new Error('Error al registrar usuario')
  }

  return true
}
