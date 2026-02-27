<template>
  <div class="min-h-screen flex items-center justify-center bg-page-bg px-4">
    <div class="max-w-md w-full bg-gradient-to-br from-teal-400 to-teal-300 rounded-2xl shadow-xl p-8">
      <h1 class="text-3xl font-bold text-center text-teal-950 mb-8">
        Diario Pediátrico
      </h1>

      <form @submit.prevent="handleLogin" class="space-y-6">
        
        <div>
          <label for="email" class="block text-sm font-medium text-teal-950 mb-2">
            Email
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
            Contraseña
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

        <div v-if="errorMessage" class="text-red-600 text-sm text-center bg-red-50 p-3 rounded-lg border border-red-200">
          {{ errorMessage }}
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-gradient-to-r from-orange-300 to-orange-200 text-teal-950 py-2 px-4 rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-md hover:shadow-lg flex items-center justify-center"
        >
          <span v-if="loading" class="inline-block animate-spin mr-2">⏳</span>
          <span>{{ loading ? 'Accediendo...' : 'Acceder' }}</span>
        </button>
      </form>

      <div class="mt-6 text-center">
        <RouterLink
          to="/register"
          class="text-text-950 hover:opacity-80 text-sm underline font-medium"
        >
          Regístrese aquí
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  loading.value = true
  errorMessage.value = ''

  const result = await authStore.login(email.value, password.value)

  loading.value = false

  if (result.success) {
    router.push('/diario')
  } else {
    errorMessage.value = result.error
  }
}
</script>
