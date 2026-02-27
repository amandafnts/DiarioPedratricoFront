<template>
  <div class="min-h-screen flex items-center justify-center bg-page-bg px-4 py-8">
    <div class="max-w-md w-full bg-gradient-to-br from-teal-400 to-teal-300 rounded-2xl shadow-xl p-8">
      <h1 class="text-3xl font-bold text-center text-teal-950 mb-8">
        Formulario de Registro
      </h1>

      <div v-if="successMessage" class="mb-6">
        <div class="p-4 bg-gradient-to-r from-pastel-green-50 to-pastel-green-100 text-pastel-green-700 rounded-lg text-center border border-pastel-green-300">
          {{ successMessage }}
        </div>
        <div class="mt-3 text-center">
          <RouterLink
            to="/login"
            class="text-text-950 hover:opacity-80 text-sm underline font-medium"
          >
            Para iniciar sesión pulse aquí
          </RouterLink>
        </div>
      </div>

      <form @submit.prevent="handleRegister" class="space-y-5">
        <div>
          <label for="nombre" class="block text-sm font-medium text-teal-950 mb-2">
            Nombre *
          </label>
          <input
            id="nombre"
            v-model="nombre"
            type="text"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition bg-white"
            placeholder="Tu nombre"
          />
        </div>

        <div>
          <label for="apellidos" class="block text-sm font-medium text-teal-950 mb-2">
            Apellidos *
          </label>
          <input
            id="apellidos"
            v-model="apellidos"
            type="text"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition bg-white"
            placeholder="Tus apellidos"
          />
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-teal-950 mb-2">
            Email *
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition bg-white"
            placeholder="tu@email.com"
          />
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-teal-950 mb-2">
            Contraseña *
          </label>
          <div class="relative">
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition pr-10 bg-white"
              placeholder="••••••••"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              <span v-if="showPassword">👁️</span>
              <span v-else>👁️‍🗨️</span>
            </button>
          </div>
        </div>

        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-teal-950 mb-2">
            Repetir contraseña *
          </label>
          <div class="relative">
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              :type="showConfirmPassword ? 'text' : 'password'"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition pr-10 bg-white"
              placeholder="••••••••"
            />
            <button
              type="button"
              @click="showConfirmPassword = !showConfirmPassword"
              class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              <span v-if="showConfirmPassword">👁️</span>
              <span v-else>👁️‍🗨️</span>
            </button>
          </div>
          <div v-if="passwordError" class="text-red-600 text-sm mt-2 bg-red-50 p-2 rounded border border-red-200">
            {{ passwordError }}
          </div>
        </div>

        <div v-if="errorMessage" class="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg border border-red-200">
          {{ errorMessage }}
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-gradient-to-r from-orange-300 to-orange-200 text-teal-950 py-2 px-4 rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-md hover:shadow-lg flex items-center justify-center"
        >
          <span v-if="loading" class="inline-block animate-spin mr-2">⏳</span>
          <span>{{ loading ? 'Registrando...' : 'Registrar' }}</span>
        </button>
      </form>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { register } from '@/api/auth'

const router = useRouter()

const nombre = ref('')
const apellidos = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')
const passwordError = ref('')
const successMessage = ref('')

const handleRegister = async () => {  
  errorMessage.value = ''
  passwordError.value = ''
  successMessage.value = ''

  if (password.value !== confirmPassword.value) {
    passwordError.value = 'Las contraseñas no coinciden'
    return
  }

  loading.value = true

  try {
    await register(nombre.value, apellidos.value, email.value, password.value)
    
    successMessage.value = 'Se ha registrado correctamente'
    loading.value = false
    
    setTimeout(() => {
      router.push('/login')
    }, 1500)
    
  } catch (error) {
    loading.value = false
    
    if (error.message === 'El email ya está registrado') {
      errorMessage.value = 'Este email ya está registrado'
    } else {
      errorMessage.value = error.message
    }
  }
}
</script>
