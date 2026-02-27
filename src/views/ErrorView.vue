<template>
  <AppLayout titulo="Error">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-md mx-auto bg-gradient-to-br from-teal-400 to-teal-300 rounded-xl shadow-lg p-8 text-center">
        <div class="text-6xl mb-4">⚠️</div>
        
        <h1 class="text-3xl font-bold text-teal-950 mb-4">
          Algo salió mal
        </h1>
        
        <p class="text-teal-900 mb-6">
          Lo sentimos, ha ocurrido un error al cargar la información. Por favor, intenta nuevamente.
        </p>
        
        <div class="space-y-3">
          <button
            @click="volverAHome"
            class="w-full bg-gradient-to-r from-orange-300 to-orange-200 text-teal-950 py-3 px-4 rounded-lg font-medium hover:opacity-90 transition shadow-md hover:shadow-lg"
          >
            Volver a página principal
          </button>
          
          <button
            @click="cerrarSesion"
            class="w-full bg-gradient-to-r from-neutral-400 to-neutral-500 text-neutral-950 py-3 px-4 rounded-lg font-medium hover:opacity-90 transition shadow-sm hover:shadow-md"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import AppLayout from '@/components/AppLayout.vue'

const router = useRouter()
const authStore = useAuthStore()

const volverAHome = () => {
  router.push('/diario')
}

const cerrarSesion = () => {
  authStore.logout()
  router.push('/login')
}
</script>
