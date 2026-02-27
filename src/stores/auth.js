import { ref } from 'vue'
import { defineStore } from 'pinia'
import { login as apiLogin } from '@/api/auth'

export const useAuthStore = defineStore('auth', () => {
  
  const token = ref(localStorage.getItem('token') || null)
  const idUsuario = ref(localStorage.getItem('idUsuario') || null)
  const usuario = ref(JSON.parse(localStorage.getItem('usuario') || 'null'))
  const logueado = ref(!!token.value)

  const login = async (email, contrasena) => {
    try {
      const data = await apiLogin(email, contrasena)
      
      localStorage.setItem('token', data.token)
      localStorage.setItem('idUsuario', data.usuario.idUsuario)
      localStorage.setItem('usuario', JSON.stringify(data.usuario))
      
      token.value = data.token
      idUsuario.value = data.usuario.idUsuario
      usuario.value = data.usuario
      logueado.value = true
      
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('idUsuario')
    localStorage.removeItem('usuario')
        
    token.value = null
    idUsuario.value = null
    usuario.value = null
    logueado.value = false
  }

  return {
    token,
    idUsuario,
    usuario,
    logueado,
    login,
    logout
  }
})
