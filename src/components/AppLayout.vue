<template>
  <div class="min-h-screen bg-page-bg">
    
    <div
      v-if="menuOpen"
      @click="closeMenu"
      class="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
    ></div>

    <!-- Menú Lateral -->
    <div
      :class="[
        'fixed top-0 left-0 h-full bg-gradient-to-b from-stone-900 to-stone-500 shadow-lg z-50 transform transition-transform duration-300 ease-in-out',
        menuOpen ? 'translate-x-0' : '-translate-x-full',
        'w-3/4 md:w-64'
      ]"
    >
      <div class="flex justify-between items-center p-4 border-b border-white/20">
        <h2 class="text-lg font-semibold text-white">Menú</h2>
        <button
          @click="closeMenu"
          class="text-white hover:text-white/80 focus:outline-none transition"
          aria-label="Cerrar menú"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <nav class="py-4">
        <ul>
          <li v-if="tieneNinos">
            <button
              @click="toggleSubmenu"
              class="w-full text-left px-6 py-3 text-white hover:bg-white/10 transition flex items-center justify-between"
            >
              <span>Niños</span>
              <svg 
                class="w-4 h-4 transition-transform"
                :class="{ 'rotate-180': submenuAbierto }"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <ul v-show="submenuAbierto" class="bg-black/10">
              <li v-for="nino in ninos" :key="nino.idNino">
                <button
                  @click="irAEditarNino(nino.idNino)"
                  class="w-full text-left px-10 py-2 text-sm text-white/90 hover:bg-white/10 transition"
                >
                  {{ nino.nombreCompleto }}
                </button>
              </li>
              <li class="border-t border-white/20 mt-1 pt-1">
                <button
                  @click="irACrearNino"
                  class="w-full text-left px-10 py-2 text-sm text-white hover:bg-white/10 font-medium transition"
                >
                  + Añadir nuevo niño
                </button>
              </li>
            </ul>
          </li>
          
          <li>
            <button
              @click="handleMenuClick('diario')"
              :disabled="!tieneNinos"
              :class="[
                'w-full text-left px-6 py-3 transition',
                tieneNinos 
                  ? 'text-white hover:bg-white/10 cursor-pointer' 
                  : 'text-white/40 cursor-not-allowed opacity-50'
              ]"
            >
              Diario
            </button>
          </li>
          <li>
            <button
              @click="handleMenuClick('historial')"
              :disabled="!tieneNinos"
              :class="[
                'w-full text-left px-6 py-3 transition',
                tieneNinos 
                  ? 'text-white hover:bg-white/10 cursor-pointer' 
                  : 'text-white/40 cursor-not-allowed opacity-50'
              ]"
            >
              Historial
            </button>
          </li>
          <li class="border-t border-white/20 mt-4 pt-4">
            <button
              @click="handleLogout"
              class="w-full text-left px-6 py-3 text-white hover:bg-white/10 transition"
            >
              Cerrar Sesión
            </button>
          </li>
        </ul>
      </nav>
    </div>

    <header class="bg-gradient-to-r from-teal-600 to-orange-200 shadow-lg sticky top-0 z-30">
      <div class="container mx-auto px-4 py-4 flex items-center justify-between">
        <button
          @click="toggleMenu"
          class="text-teal-950 hover:opacity-80 focus:outline-none transition"
          aria-label="Menú"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <h1 class="text-2xl md:text-3xl font-bold text-teal-950 absolute left-1/2 transform -translate-x-1/2">
          {{ titulo }}
        </h1>
        
        <div class="w-6"></div>
      </div>
    </header>

    <slot></slot>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { listarNinos } from '@/api/ninos'

// Esto son los props
const props = defineProps({
  titulo: {
    type: String,
    default: 'Diario Pediátrico'
  }
})

const router = useRouter()
const authStore = useAuthStore()

const menuOpen = ref(false)
const submenuAbierto = ref(false)

const ninos = ref([])
const tieneNinos = ref(false)

onMounted(async () => {
  const idUsuario = authStore.idUsuario
  
  if (!idUsuario) {
    return
  }

  try {
    ninos.value = await listarNinos(idUsuario)
    tieneNinos.value = ninos.value.length > 0
  } catch (error) {
    console.error('Error al cargar niños para el menú:', error)
  }
})

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}

const closeMenu = () => {
  menuOpen.value = false
  submenuAbierto.value = false
}

const toggleSubmenu = () => {
  submenuAbierto.value = !submenuAbierto.value
}

const irAEditarNino = (idNino) => {
  closeMenu()
  router.push(`/nino/${idNino}/editar`)
}

const irACrearNino = () => {
  closeMenu()
  router.push('/nino/nuevo')
}

const handleMenuClick = (option) => {
  closeMenu()
  if (option === 'diario') {
    router.push('/diario')
  } else if (option === 'historial') {
    router.push('/historial')
  }
}

const handleLogout = () => {
  closeMenu()
  authStore.logout()
  router.push('/login')
}
</script>
