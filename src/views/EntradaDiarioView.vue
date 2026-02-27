<template>
  <AppLayout :titulo="modoEdicion ? 'Ver/Editar Entrada' : 'Registro Diario de Salud'">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto bg-teal-200 rounded-lg shadow-md p-8">
        <h2 class="text-2xl font-bold text-teal-950 text-center mb-2">
          {{ modoEdicion ? 'Ver/Editar Entrada' : 'Registro Diario de Salud' }}
        </h2>

        <div class="text-center mb-6">
          <label for="fecha" class="block text-sm font-medium text-teal-800 mb-2">
            Fecha de la entrada:
          </label>
          <input
            id="fecha"
            v-model="fechaEntrada"
            type="date"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
          />
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-8">
          <div class="border-t pt-6">
            <h3 class="text-lg font-semibold text-gray-800 mb-4">Síntomas</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              <label v-for="sintoma in opciones" :key="sintoma" class="flex items-center">
                <input
                  type="checkbox"
                  :value="sintoma"
                  v-model="formData.sintomas"
                  class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span class="ml-2 text-sm text-gray-700">{{ sintoma }}</span>
              </label>
            </div>

            <div>
              <label for="observacionesSintomas" class="block text-sm font-medium text-gray-700 mb-2">
                Observaciones adicionales
              </label>
              <textarea
                id="observacionesSintomas"
                v-model="formData.observacionesSintomas"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition resize-none"
                placeholder="Detalles adicionales sobre los síntomas..."
              ></textarea>
            </div>
          </div>

          <div class="border-t pt-6">
            <h3 class="text-lg font-semibold text-teal-950 mb-4">Rutina Diaria</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="horasSueno" class="block text-sm font-medium text-teal-900 mb-2">
                  Horas de sueño
                </label>
                <input
                  id="horasSueno"
                  v-model.number="formData.horasSueno"
                  type="number"
                  step="0.5"
                  min="0"
                  max="24"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
                  placeholder="Ej: 8.5"
                />
              </div>

              <div>
                <label for="alimentacion" class="block text-sm font-medium text-teal-900 mb-2">
                  Alimentación
                </label>
                <select
                  id="alimentacion"
                  v-model="formData.alimentacion"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
                >
                  <option value="">Selecciona una opción</option>
                  <option value="Normal">Normal</option>
                  <option value="Escasa">Escasa</option>
                  <option value="Inapetencia">Inapetencia</option>
                </select>
              </div>
            </div>
          </div>

          <div class="border-t pt-6">
            <h3 class="text-lg font-semibold text-teal-950 mb-4">Medicamentos</h3>
            
            <div v-if="formData.medicamentos.length > 0" class="space-y-4 mb-4">
              <div 
                v-for="(med, index) in formData.medicamentos" 
                :key="index"
                class="grid grid-cols-1 md:grid-cols-4 gap-3 items-end p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <label :for="'med-nombre-' + index" class="block text-sm font-medium text-teal-900 mb-2">
                    Nombre
                  </label>
                  <input
                    :id="'med-nombre-' + index"
                    v-model="med.nombre"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
                    placeholder="Ej: Paracetamol"
                  />
                </div>

                <div>
                  <label :for="'med-dosis-' + index" class="block text-sm font-medium text-teal-900 mb-2">
                    Dosis
                  </label>
                  <input
                    :id="'med-dosis-' + index"
                    v-model="med.dosis"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
                    placeholder="Ej: 5ml"
                  />
                </div>

                <!-- Hora -->
                <div>
                  <label :for="'med-hora-' + index" class="block text-sm font-medium text-teal-900 mb-2">
                    Hora
                  </label>
                  <input
                    :id="'med-hora-' + index"
                    v-model="med.hora"
                    type="time"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
                  />
                </div>

                <div>
                  <button
                    type="button"
                    @click="eliminarMedicamento(index)"
                    class="w-full px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition flex items-center justify-center"
                    title="Eliminar medicamento"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              @click="agregarMedicamento"
              class="text-indigo-600 hover:text-indigo-800 text-sm font-medium underline"
            >
              + Añadir medicamento
            </button>
          </div>

          <div class="border-t pt-6">
            <h3 class="text-lg font-semibold text-teal-950 mb-4">Citas Médicas</h3>
            
            <div v-if="formData.citasMedicas.length > 0" class="space-y-4 mb-4">
              <div 
                v-for="(cita, index) in formData.citasMedicas" 
                :key="index"
                class="grid grid-cols-1 md:grid-cols-3 gap-3 items-end p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <label :for="'cita-hora-' + index" class="block text-sm font-medium text-teal-900 mb-2">
                    Hora
                  </label>
                  <input
                    :id="'cita-hora-' + index"
                    v-model="cita.hora"
                    type="time"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
                  />
                </div>

                <div>
                  <label :for="'cita-centro-' + index" class="block text-sm font-medium text-teal-900 mb-2">
                    Centro
                  </label>
                  <input
                    :id="'cita-centro-' + index"
                    v-model="cita.centro"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
                    placeholder="Ej: Centro de Salud La Paz"
                  />
                </div>

                <div>
                  <label :for="'cita-tipo-' + index" class="block text-sm font-medium text-teal-900 mb-2">
                    Tipo de cita
                  </label>
                  <input
                    :id="'cita-tipo-' + index"
                    v-model="cita.tipoCita"
                    type="text"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
                    placeholder="Ej: Revisión, Vacuna, etc."
                  />
                </div>

                <div>
                  <button
                    type="button"
                    @click="eliminarCitaMedica(index)"
                    class="w-full px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition flex items-center justify-center"
                    title="Eliminar cita médica"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              @click="agregarCitaMedica"
              class="text-indigo-600 hover:text-indigo-800 text-sm font-medium underline"
            >
              + Añadir cita médica
            </button>
          </div>

          <div class="border-t pt-6">
            <h3 class="text-lg font-semibold text-teal-950 mb-4">Notas</h3>
            <textarea
              id="notas"
              v-model="formData.notas"
              rows="4"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition resize-none"
              placeholder="Comentarios generales sobre el día..."
            ></textarea>
          </div>

          <div v-if="errorMessage" class="p-4 bg-red-100 text-red-700 rounded-lg">
            {{ errorMessage }}
          </div>

          <div v-if="successMessage" class="p-4 bg-green-100 text-green-700 rounded-lg">
            {{ successMessage }}
          </div>

          <div class="flex gap-4 pt-4">
            <button
              v-if="modoEdicion"
              type="button"
              @click="handleEliminar"
              :disabled="loading"
              class="flex-1 bg-red-600 text-red-950 py-3 px-4 rounded-lg font-medium hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
            >
              Borrar
            </button>
            <button
              type="button"
              @click="cancelar"
              class="flex-1 bg-gradient-to-r from-neutral-400 to-neutral-500 text-neutral-950 py-2 px-4 rounded-lg font-medium hover:opacity-90 transition shadow-sm hover:shadow-md"
            >
              Cancelar
            </button>
            <button
              type="submit"
              :disabled="loading || !formularioTieneDatos"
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
import { crearEntrada, editarEntrada, obtenerEntradas, eliminarEntrada } from '@/api/entradas'
import AppLayout from '@/components/AppLayout.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const opciones = [
  'Tos',
  'Dolor de cabeza',
  'Dolor de garganta',
  'Dolor de oído',
  'Vómito y/o diarrea',
  'Fiebre',
  'Sarpullido',
  'Congestión (mocos)',
  'Otro'
]

// Mapeo de síntomas entre frontend y API
const convertirSintoma = {
  'Tos': 'TOS',
  'Dolor de cabeza': 'DOLOR_CABEZA',
  'Dolor de garganta': 'DOLOR_GARGANTA',
  'Dolor de oído': 'DOLOR_OIDO',
  'Vómito y/o diarrea': 'VOMITO_DIARREA',
  'Fiebre': 'FIEBRE',
  'Sarpullido': 'SARPULLIDO',
  'Congestión (mocos)': 'CONGESTION',
  'Otro': 'OTRO'
}

const mostrarSintoma = {
  'TOS': 'Tos',
  'DOLOR_CABEZA': 'Dolor de cabeza',
  'DOLOR_GARGANTA': 'Dolor de garganta',
  'DOLOR_OIDO': 'Dolor de oído',
  'VOMITO_DIARREA': 'Vómito y/o diarrea',
  'FIEBRE': 'Fiebre',
  'SARPULLIDO': 'Sarpullido',
  'CONGESTION': 'Congestión (mocos)',
  'OTRO': 'Otro'
}

// Detectamos modo edición
const modoEdicion = computed(() => route.query.editar === 'true')

// Fecha de la entrada (viene como query param o vacío)
const fechaEntrada = ref(route.query.fecha || '')

// ID del niño (viene como query param)
const idNino = ref(route.query.idNino || null)

const formData = ref({
  sintomas: [],
  observacionesSintomas: '',
  horasSueno: null,
  alimentacion: '',
  medicamentos: [],
  citasMedicas: [],
  notas: ''
})

const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

const formularioTieneDatos = computed(() => {
  return (
    formData.value.sintomas.length > 0 ||
    formData.value.observacionesSintomas.trim() !== '' ||
    formData.value.horasSueno !== null ||
    formData.value.alimentacion !== '' ||
    formData.value.medicamentos.length > 0 ||
    formData.value.citasMedicas.length > 0 ||
    formData.value.notas.trim() !== ''
  )
})

// Cargar datos si es modo edición
onMounted(async () => {
  console.log('onMounted - Modo edición:', modoEdicion.value)
  console.log('onMounted - idNino:', idNino.value)
  console.log('onMounted - fechaEntrada:', fechaEntrada.value)
  
  if (!idNino.value) {
    errorMessage.value = 'No se ha especificado el niño'
    return
  }

  if (modoEdicion.value) {
    console.log('Iniciando carga de entrada existente...')
    await cargarEntradaExistente()
  }
})

// Cargar entrada existente
const cargarEntradaExistente = async () => {
  loading.value = true
  try {
    console.log('Cargando entrada para:', { idNino: idNino.value, fecha: fechaEntrada.value })
    
    const entradas = await obtenerEntradas(idNino.value, fechaEntrada.value, fechaEntrada.value)
    
    console.log('Entradas recibidas:', entradas)
    
    if (entradas.length > 0) {
      const entrada = entradas[0]
      
      console.log('Cargando entrada:', entrada)
      
      if (entrada.sintomas && entrada.sintomas.length > 0) {
        formData.value.sintomas = entrada.sintomas.map(s => {
          return mostrarSintoma[s.sintoma] || s.sintoma
        })
      } else {
        formData.value.sintomas = []
      }
      
      formData.value.observacionesSintomas = entrada.observacionesSintomas || ''
      
      formData.value.horasSueno = entrada.horasSueno || null
      formData.value.alimentacion = entrada.alimentacion || ''
      
      formData.value.medicamentos = entrada.medicamentos || []
      
      formData.value.citasMedicas = entrada.citasMedicas || []
      
      formData.value.notas = entrada.notas || ''
      
      console.log('Datos cargados en formData:', formData.value)
    } else {
      console.log('No se encontró entrada para esta fecha')
    }
  } catch (error) {
    console.error('Error al cargar entrada:', error)
    errorMessage.value = 'Error al cargar los datos de la entrada'
  } finally {
    loading.value = false
  }
}

const agregarMedicamento = () => {
  formData.value.medicamentos.push({
    nombre: '',
    dosis: '',
    hora: ''
  })
}

const eliminarMedicamento = (index) => {
  formData.value.medicamentos.splice(index, 1)
}

const agregarCitaMedica = () => {
  formData.value.citasMedicas.push({
    hora: '',
    centro: '',
    tipoCita: ''
  })
}

const eliminarCitaMedica = (index) => {
  formData.value.citasMedicas.splice(index, 1)
}

const cancelar = () => {
  router.push({
    path: '/diario',
    query: { idNino: idNino.value }
  })
}

const handleEliminar = async () => {
  // Confirmar con el usuario
  if (!confirm('¿Estás seguro de que deseas borrar esta entrada?')) {
    return
  }

  try {
    loading.value = true
    errorMessage.value = ''
    
    const idNino = parseInt(route.query.idNino)
    
    await eliminarEntrada(idNino, fechaEntrada.value)
    
    router.push({
      path: '/diario',
      query: { idNino: idNino }
    })
  } catch (error) {
    console.error('Error al eliminar entrada:', error)
    errorMessage.value = error.message || 'Error al eliminar la entrada'
    loading.value = false
  }
}

const handleSubmit = async () => {
  if (!formularioTieneDatos.value) {
    errorMessage.value = 'Debe rellenar al menos un campo para guardar la entrada'
    return
  }

  loading.value = true
  errorMessage.value = ''
  successMessage.value = ''

  try {
    const entradaData = {
      fecha: fechaEntrada.value
    }

    if (modoEdicion.value) {
      // Modo edición: enviar todos los campos
      entradaData.horasSueno = (formData.value.horasSueno !== null && formData.value.horasSueno !== '') 
        ? parseFloat(formData.value.horasSueno) 
        : null
      
      entradaData.alimentacion = formData.value.alimentacion || null
      
      entradaData.notas = formData.value.notas.trim() || null
      
      entradaData.observacionesSintomas = formData.value.observacionesSintomas.trim() || null
      
      entradaData.sintomas = formData.value.sintomas.length > 0 
        ? formData.value.sintomas.map(s => ({ sintoma: convertirSintoma[s] || s }))
        : []
      
      entradaData.medicamentos = formData.value.medicamentos
        .filter(m => m.nombre && m.dosis && m.hora)
        .length > 0
        ? formData.value.medicamentos.filter(m => m.nombre && m.dosis && m.hora)
        : []
      
      entradaData.citasMedicas = formData.value.citasMedicas
        .filter(c => c.hora && c.centro && c.tipoCita)
      
      if (entradaData.citasMedicas.length === 0) {
        entradaData.citasMedicas = []
      }
      
      console.log('Datos a enviar (editar):', entradaData)
      await editarEntrada(idNino.value, entradaData)
    } else {
      // Modo creación: solo incluir campos que tengan datos
      if (formData.value.horasSueno !== null && formData.value.horasSueno !== '') {
        entradaData.horasSueno = parseFloat(formData.value.horasSueno)
      }

      if (formData.value.alimentacion) {
        entradaData.alimentacion = formData.value.alimentacion
      }

      if (formData.value.notas.trim()) {
        entradaData.notas = formData.value.notas.trim()
      }

      if (formData.value.observacionesSintomas.trim()) {
        entradaData.observacionesSintomas = formData.value.observacionesSintomas.trim()
      }

      if (formData.value.sintomas.length > 0) {
        entradaData.sintomas = formData.value.sintomas.map(s => ({ 
          sintoma: convertirSintoma[s] || s 
        }))
      }

      if (formData.value.medicamentos.length > 0) {
        entradaData.medicamentos = formData.value.medicamentos.filter(m => m.nombre && m.dosis && m.hora)
      }

      if (formData.value.citasMedicas.length > 0) {
        const citasValidas = formData.value.citasMedicas.filter(c => c.hora && c.centro && c.tipoCita)
        if (citasValidas.length > 0) {
          entradaData.citasMedicas = citasValidas
        }
      }
      
      console.log('Datos a enviar (crear):', entradaData)
      await crearEntrada(idNino.value, entradaData)
    }

    successMessage.value = 'Guardado correctamente'

    setTimeout(() => {
      router.push({
        path: '/diario',
        query: { idNino: idNino.value }
      })
    }, 1500)
  } catch (error) {
    errorMessage.value = error.message || 'Error al guardar la entrada'
  } finally {
    loading.value = false
  }
}
</script>
