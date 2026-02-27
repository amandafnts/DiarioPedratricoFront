<template>
  <AppLayout :titulo="modoEdicion ? 'Editar Niño' : 'Registrar Niño'">
    
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-2xl mx-auto bg-gradient-to-br from-card-300 to-card-50 rounded-2xl shadow-xl p-8">
        <h2 v-if="!modoEdicion" class="text-2xl font-bold text-teal-950 mb-6">Registrar Niño/a</h2>
        
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label for="nombreCompleto" class="block text-sm font-medium text-teal-950 mb-2">
              Nombre Completo *
            </label>
            <input
              id="nombreCompleto"
              v-model="formData.nombreCompleto"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition bg-white"
              placeholder="Nombre y apellidos del niño/a"
            />
          </div>

          <div>
            <label for="fechaNacimiento" class="block text-sm font-medium text-teal-950 mb-2">
              Fecha de Nacimiento *
            </label>
            <input
              id="fechaNacimiento"
              v-model="formData.fechaNacimiento"
              type="date"
              required
              :max="hoy"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition bg-white"
            />
          </div>

          <div>
            <label for="alergias" class="block text-sm font-medium text-text-950 mb-2">
              Alergias
            </label>
            <textarea
              id="alergias"
              v-model="formData.alergias"
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition resize-none bg-white"
              placeholder="Listado de alergias (opcional)"
            ></textarea>
          </div>

          <div>
            <label for="observaciones" class="block text-sm font-medium text-text-950 mb-2">
              Observaciones
            </label>
            <textarea
              id="observaciones"
              v-model="formData.observaciones"
              rows="3"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition resize-none bg-white"
              placeholder="Observaciones adicionales (opcional)"
            ></textarea>
          </div>

          <div v-if="errorMessage" class="p-4 bg-gradient-to-r from-red-50 to-pastel-pink-100 text-red-700 rounded-lg border border-red-200">
            {{ errorMessage }}
          </div>

          <div v-if="successMessage" class="p-4 bg-gradient-to-r from-pastel-green-50 to-pastel-green-100 text-pastel-green-700 rounded-lg border border-pastel-green-300">
            Guardado correctamente
          </div>

          <div class="flex gap-4">
            <button
              type="button"
              @click="cancelar"
              class="flex-1 bg-gradient-to-r from-neutral-400 to-neutral-500 text-neutral-950 py-2 px-4 rounded-lg font-medium hover:opacity-90 transition shadow-sm hover:shadow-md"
            >
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="flex-1 bg-gradient-to-r from-teal-400 to-teal-500 text-text-950 py-2 px-4 rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-md hover:shadow-lg flex items-center justify-center"
            >
              <span v-if="loading" class="inline-block animate-spin mr-2">⏳</span>
              <span>{{ loading ? 'Guardando...' : 'Guardar' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { crearNino, editarNino, obtenerNino } from '@/api/ninos'
import AppLayout from '@/components/AppLayout.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const modoEdicion = computed(() => !!route.params.id)
const idNinoEditar = computed(() => route.params.id)

const hoy = computed(() => {
  const fecha = new Date()
  return fecha.toISOString().split('T')[0]
})

const formData = ref({
  nombreCompleto: '',
  fechaNacimiento: '',
  alergias: '',
  observaciones: ''
})

const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const cargarDatosNino = async () => {
  const idUsuario = authStore.idUsuario
  
  if (!idUsuario) {
    router.push('/error')
    return
  }

  if (modoEdicion.value) {
    loading.value = true
    errorMessage.value = ''
    successMessage.value = ''
    try {
      const datosNino = await obtenerNino(idNinoEditar.value)
      formData.value = {
        nombreCompleto: datosNino.nombreCompleto,
        fechaNacimiento: datosNino.fechaNacimiento.split('T')[0],
        alergias: datosNino.alergias || '',
        observaciones: datosNino.observaciones || ''
      }
    } catch (error) {
      errorMessage.value = 'Error al cargar los datos del niño'
      console.error(error)
    } finally {
      loading.value = false
    }
  } else {
    formData.value = {
      nombreCompleto: '',
      fechaNacimiento: '',
      alergias: '',
      observaciones: ''
    }
    errorMessage.value = ''
    successMessage.value = ''
  }
}

onMounted(cargarDatosNino)

const cancelar = () => {
  router.push('/diario')
}

const handleSubmit = async () => {
  loading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  const idUsuario = authStore.idUsuario

  if (!idUsuario) {
    errorMessage.value = 'Error de autenticación'
    loading.value = false
    return
  }

  const ninoData = {
    nombreCompleto: formData.value.nombreCompleto,
    fechaNacimiento: formData.value.fechaNacimiento
  }

  if (formData.value.alergias.trim()) {
    ninoData.alergias = formData.value.alergias.trim()
  }

  if (formData.value.observaciones.trim()) {
    ninoData.observaciones = formData.value.observaciones.trim()
  }

  try {
    if (modoEdicion.value) {
      await editarNino(idNinoEditar.value, ninoData)
    } else {
      await crearNino(idUsuario, ninoData)
    }
    
    successMessage.value = 'Guardado correctamente'
    
    setTimeout(() => {
      router.push('/diario')
    }, 1500)
  } catch (error) {
    errorMessage.value = error.message || 'Error al registrar el niño'
  } finally {
    loading.value = false
  }
}
</script>
