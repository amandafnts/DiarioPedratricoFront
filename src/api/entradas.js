import { API_BASE_URL, getAuthHeaders } from '@/config/api'

export const obtenerEntradas = async (idNino, fechaDesde, fechaHasta) => {
  const params = new URLSearchParams({
    fechaDesde,
    fechaHasta
  })

  const response = await fetch(`${API_BASE_URL}/nino/${idNino}/entrada?${params}`, {
    method: 'GET',
    headers: getAuthHeaders()
  })

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('No autorizado')
    }
    if (response.status === 404) {
      throw new Error('Niño no encontrado')
    }
    throw new Error('Error al obtener las entradas')
  }

  const data = await response.json()
  return data
}

export const crearEntrada = async (idNino, entradaData) => {
  const response = await fetch(`${API_BASE_URL}/nino/${idNino}/entrada`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(entradaData)
  })

  if (!response.ok) {
    if (response.status === 400) {
      throw new Error('Entrada ya existe para esa fecha o datos inválidos')
    }
    if (response.status === 401) {
      throw new Error('No autorizado')
    }
    if (response.status === 404) {
      throw new Error('Niño no encontrado')
    }
    throw new Error('Error al crear la entrada')
  }

  return true
}

export const editarEntrada = async (idNino, entradaData) => {
  const response = await fetch(`${API_BASE_URL}/nino/${idNino}/entrada`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(entradaData)
  })

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('No autorizado')
    }
    if (response.status === 404) {
      throw new Error('Entrada no encontrada')
    }
    throw new Error('Error al editar la entrada')
  }

  return true
}

export const eliminarEntrada = async (idNino, fecha) => {
  const params = new URLSearchParams({ fecha })

  const response = await fetch(`${API_BASE_URL}/nino/${idNino}/entrada?${params}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  })

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('No autorizado')
    }
    if (response.status === 404) {
      throw new Error('Entrada no encontrada')
    }
    throw new Error('Error al eliminar la entrada')
  }

  return true
}
