import { API_BASE_URL, getAuthHeaders } from '@/config/api'

export const listarNinos = async (idUsuario) => {
  const response = await fetch(`${API_BASE_URL}/usuario/${idUsuario}/nino`, {
    method: 'GET',
    headers: getAuthHeaders()
  })

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('No autorizado')
    }
    throw new Error('Error al obtener la lista de niños')
  }

  const data = await response.json()
  return data
}

export const crearNino = async (idUsuario, ninoData) => {
  const response = await fetch(`${API_BASE_URL}/usuario/${idUsuario}/nino`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(ninoData)
  })

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('No autorizado')
    }
    const errorData = await response.text()
    console.error('Error al crear niño:', errorData)
    throw new Error('Error al crear el niño')
  }

  const data = await response.json()
  return data
}

export const obtenerNino = async (idNino) => {
  const response = await fetch(`${API_BASE_URL}/nino/${idNino}`, {
    method: 'GET',
    headers: getAuthHeaders()
  })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Niño no encontrado')
    }
    if (response.status === 401) {
      throw new Error('No autorizado')
    }
    throw new Error('Error al obtener los datos del niño')
  }

  const data = await response.json()
  return data
}

export const editarNino = async (idNino, ninoData) => {
  const response = await fetch(`${API_BASE_URL}/nino/${idNino}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(ninoData)
  })

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('Niño no encontrado')
    }
    if (response.status === 401) {
      throw new Error('No autorizado')
    }
    throw new Error('Error al actualizar los datos del niño')
  }

  return true
}
