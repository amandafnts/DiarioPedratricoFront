<template>
  <AppLayout titulo="Diario Pediátrico">
    
    <div class="container mx-auto px-4 py-6 max-w-4xl">
      <div v-if="loading" class="text-center py-12">
        <div class="inline-block animate-spin text-4xl mb-4">⏳</div>
        <p class="text-gray-600">Cargando información...</p>
      </div>

      <div v-else-if="!tieneNinos" class="max-w-md mx-auto bg-gradient-to-br from-teal-400 to-teal-300 rounded-2xl shadow-xl p-8 text-center">
        <h2 class="text-2xl font-bold text-teal-950 mb-2">
          No tienes niños registrados
        </h2>
        <p class="text-teal-700 mb-6">
          Por favor, registre un/a niño/a para continuar
        </p>
        <button
          @click="irACrearNino"
          class="bg-gradient-to-r from-orange-300 to-orange-200 text-teal-950 px-6 py-3 rounded-lg font-medium hover:opacity-90 transition shadow-md hover:shadow-lg"
        >
          Registrar niño/a
        </button>
      </div>

      <div v-else class="space-y-6">
        <div class="text-center py-4">
          <p class="text-lg text-teal-950">
            Bienvenid@ a tu Diario digital de gestión de salud infantil          </p>
        </div>

        <div class="bg-gradient-to-br from-teal-400 to-teal-300 rounded-xl shadow-md p-4">
          <label for="nino-select" class="block text-sm font-medium text-text-950 mb-2">
            Selecciona un niño:
          </label>
          <select
            id="nino-select"
            v-model="ninoSeleccionadoId"
            @change="cambiarNino"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition bg-white"
          >
            <option v-for="nino in ninos" :key="nino.idNino" :value="nino.idNino">
              {{ nino.nombreCompleto }}
            </option>
          </select>
        </div>

        <div class="bg-gradient-to-br from-teal-400 to-teal-300 rounded-xl shadow-lg p-6">
          <div v-if="loadingEntrada" class="text-center py-4">
            <div class="inline-block animate-spin text-2xl">⏳</div>
          </div>

          <div v-else-if="entradaSeleccionada">
            <div class="mb-4">
              <p class="text-lg font-semibold text-gray-800">{{ formatearFecha(entradaSeleccionada.fecha) }}</p>
            </div>

            <div v-if="entradaSeleccionada.sintomas && entradaSeleccionada.sintomas.length > 0" class="mb-4">
              <p class="text-sm font-medium text-pastel-orange-700 mb-2">Síntomas:</p>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="(sintoma, index) in entradaSeleccionada.sintomas" 
                  :key="index"
                  class="bg-gradient-to-r from-pastel-orange-100 to-pastel-orange-200 text-pastel-orange-800 text-xs px-3 py-1 rounded-full border border-pastel-orange-300"
                >
                  {{ sintoma.sintoma }}
                </span>
              </div>
            </div>

            <div v-if="entradaSeleccionada.medicamentos && entradaSeleccionada.medicamentos.length > 0" class="mb-4">
              <p class="text-sm font-medium text-pastel-pink-700 mb-2">Medicamentos:</p>
              <ul class="space-y-1">
                <li 
                  v-for="(med, index) in entradaSeleccionada.medicamentos" 
                  :key="index"
                  class="text-sm text-gray-600"
                >
                  • {{ med.nombre }} - {{ med.dosis }} ({{ med.hora }})
                </li>
              </ul>
            </div>

            <div v-if="entradaSeleccionada.citasMedicas && entradaSeleccionada.citasMedicas.length > 0" class="mb-4">
              <p class="text-sm font-medium text-pastel-purple-700 mb-2">Citas Médicas:</p>
              <ul class="space-y-2">
                <li 
                  v-for="(cita, index) in entradaSeleccionada.citasMedicas" 
                  :key="index"
                  class="text-sm text-gray-600 bg-gradient-to-r from-pastel-purple-50 to-pastel-pink-50 p-2 rounded border border-pastel-purple-200"
                >
                  <p class="font-medium text-pastel-purple-700">{{ cita.tipoCita }}</p>
                  <p>{{ formatearFecha(cita.fecha) }} a las {{ cita.hora }}</p>
                  <p class="text-xs">{{ cita.centro }}</p>
                </li>
              </ul>
            </div>

            <div v-if="entradaSeleccionada.horasSueno" class="mb-4">
              <p class="text-sm font-medium text-pastel-blue-700 mb-2">Horas de Sueño:</p>
              <p class="text-sm text-gray-600 bg-gradient-to-r from-pastel-blue-50 to-pastel-blue-100 p-3 rounded border border-pastel-blue-200">
                {{ entradaSeleccionada.horasSueno }} horas
              </p>
            </div>

            <div v-if="entradaSeleccionada.alimentacion" class="mb-4">
              <p class="text-sm font-medium text-pastel-yellow-700 mb-2">Alimentación:</p>
              <p class="text-sm text-gray-600 bg-gradient-to-r from-pastel-yellow-50 to-pastel-yellow-100 p-3 rounded border border-pastel-yellow-200">
                {{ entradaSeleccionada.alimentacion }}
              </p>
            </div>

            <div v-if="entradaSeleccionada.notas" class="mb-4">
              <p class="text-sm font-medium text-pastel-green-700 mb-2">Notas:</p>
              <p class="text-sm text-gray-600 bg-pastel-green-50 p-3 rounded border border-pastel-green-200">{{ entradaSeleccionada.notas }}</p>
            </div>

            <div class="text-center mt-4">
              <button
                @click="irAEditarEntrada"
                class="bg-gradient-to-r from-orange-300 to-orange-200 text-teal-950 px-6 py-2 rounded-lg font-medium hover:opacity-90 transition shadow-md hover:shadow-lg"
              >
                Ver/Editar Entrada
              </button>
            </div>
          </div>

          <div v-else class="text-center py-4">
            <div class="mb-4">
              <p class="text-lg font-semibold text-gray-800">{{ formatearFecha(fechaSeleccionada) }}</p>
            </div>
            <p class="text-gray-500 mb-4">No hay registro para este día</p>
            <button
              @click="irACrearEntrada"
              class="bg-gradient-to-r from-orange-300 to-orange-200 text-teal-950 px-6 py-2 rounded-lg font-medium hover:opacity-90 transition shadow-md hover:shadow-lg"
            >
              Añadir Registro
            </button>
          </div>
        </div>

        <div class="bg-gradient-to-br from-teal-200 to-teal-400 rounded-xl shadow-lg p-6">
          <DatePicker
            v-model="fechaSeleccionada"
            :attributes="coloresCalendario"
            @dayclick="seleccionarDia"
            expanded
            borderless
            title-position="left"
            class="w-full"
          />
        </div>

        <div class="bg-gradient-to-br from-card-300 to-card-50 rounded-xl shadow-md p-6">
          <div class="flex flex-wrap items-center justify-center gap-6">
            <div class="flex items-center">
              <div class="w-4 h-4 rounded-full bg-green-400 mr-2"></div>
              <span class="text-sm text-gray-700">Día normal</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded-full bg-yellow-400 mr-2"></div>
              <span class="text-sm text-gray-700">Síntoma leve</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded-full bg-red-400 mr-2"></div>
              <span class="text-sm text-gray-700">Síntoma persistente</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { listarNinos } from '@/api/ninos'
import { obtenerEntradas } from '@/api/entradas'
import { DatePicker } from 'v-calendar'
import 'v-calendar/style.css'
import AppLayout from '@/components/AppLayout.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const ninos = ref([])
const loading = ref(false)
const ninoSeleccionadoId = ref(null)

const entradas = ref([])
const entradaSeleccionada = ref(null)
const fechaSeleccionada = ref(new Date())
const loadingEntrada = ref(false)

const tieneNinos = computed(() => ninos.value.length > 0)

const coloresCalendario = computed(() => {
  const attrs = []
  
  const hoy = new Date()
  const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1)
  const ultimoDiaMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0)
  
  const entradasPorFecha = {}
  entradas.value.forEach(entrada => {
    entradasPorFecha[entrada.fecha] = entrada
  })
  
  const sintomasPersistentes = detectarSintomasPersistentes()
  
  
  for (let dia = new Date(primerDiaMes); dia <= ultimoDiaMes; dia.setDate(dia.getDate() + 1)) {
    const year = dia.getFullYear()
    const month = String(dia.getMonth() + 1).padStart(2, '0')
    const day = String(dia.getDate()).padStart(2, '0')
    const fechaStr = `${year}-${month}-${day}`
    const entrada = entradasPorFecha[fechaStr]
    
    let color = 'green' // Por defecto, día normal (verde)
    
    if (entrada) {
      // Hay entrada para este día
      if (sintomasPersistentes.has(fechaStr)) {
        color = 'red' // Síntoma persistente
      } else if (entrada.sintomas && entrada.sintomas.length > 0) {
        color = 'yellow' // Síntoma leve
      }      
    }
    
    attrs.push({
      key: fechaStr,
      dates: new Date(dia),
      highlight: {
        color: color,
        fillMode: 'light'
      }
    })
  }
  
  return attrs
})

// Detectamos síntomas persistentes (mismo síntoma 3 días consecutivos)
const detectarSintomasPersistentes = () => {
  const fechasConSintomasPersistentes = new Set()
  
  const historial = [...entradas.value].sort((a, b) => 
    a.fecha.localeCompare(b.fecha)
  )
  
  for (let i = 0; i < historial.length; i++) {
    const entrada = historial[i]
    
    if (!entrada.sintomas || entrada.sintomas.length === 0) continue
    
    entrada.sintomas.forEach(sintomaObj => {
      const sintoma = sintomaObj.sintoma
      const secuencia = [entrada.fecha]
      
      // Buscamos días consecutivos posteriores con el mismo síntoma
      for (let j = i + 1; j < historial.length; j++) {
        const siguienteEntrada = historial[j]
        
        // Verificar si es el día siguiente 
        const [yearA, monthA, dayA] = historial[j - 1].fecha.split('-').map(Number)
        const [yearS, monthS, dayS] = siguienteEntrada.fecha.split('-').map(Number)
        const fechaActual = new Date(yearA, monthA - 1, dayA)
        const fechaSiguiente = new Date(yearS, monthS - 1, dayS)
        const diferenciaDias = Math.round((fechaSiguiente - fechaActual) / (1000 * 60 * 60 * 24))
        
        if (diferenciaDias !== 1) {
          // No es consecutivo
          break
        }
        
        const tieneSintoma = siguienteEntrada.sintomas?.some(s => s.sintoma === sintoma)
        
        if (tieneSintoma) {
          secuencia.push(siguienteEntrada.fecha)
        } else {
          break
        }
      }
      
      // Si la secuencia es de 3 o más días, marcar todas esas fechas como persistentes
      if (secuencia.length >= 3) {
        secuencia.forEach(fecha => fechasConSintomasPersistentes.add(fecha))
      }
    })
  }
  
  return fechasConSintomasPersistentes
}

const formatearFecha = (fecha) => {
  if (!fecha) return ''
  
  let date
  if (fecha instanceof Date) {
    date = fecha
  } else {
    const [year, month, day] = fecha.split('-')
    date = new Date(year, month - 1, day)
  }
  
  return date.toLocaleDateString('es-ES', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}

onMounted(async () => {
  const idUsuario = authStore.idUsuario
  
  if (!idUsuario) {
    router.push('/error')
    return
  }

  loading.value = true
  
  try {
    ninos.value = await listarNinos(idUsuario)
    
    if (ninos.value.length > 0) {
      //idNino en query params
      if (route.query.idNino) {
        const idFromQuery = parseInt(route.query.idNino)
        // Verificar que el niño existe en la lista
        if (ninos.value.find(n => n.idNino === idFromQuery)) {
          ninoSeleccionadoId.value = idFromQuery
        } else {
          ninoSeleccionadoId.value = ninos.value[0].idNino
        }
      } 
      else {
        ninoSeleccionadoId.value = ninos.value[0].idNino
      }
      
      await cargarEntradas()
    }
  } catch (error) {
    router.push('/error')
  } finally {
    loading.value = false
  }
})

// Watch para recargar entradas cuando volvemos de otra ruta
watch(() => route.path, (newPath, oldPath) => {
  // Si volvemos a /diario desde otra ruta
  if (newPath === '/diario' && oldPath && oldPath !== '/diario') {
    if (route.query.idNino) {
      ninoSeleccionadoId.value = parseInt(route.query.idNino)
    }

    if (ninoSeleccionadoId.value) {
      cargarEntradas()
    }
  }
})

watch(ninoSeleccionadoId, (newIdNino, oldIdNino) => {
  // Solo ejecutar si realmente cambió y no es la primera vez
  if (newIdNino && newIdNino !== oldIdNino) {
    router.replace({
      path: '/diario',
      query: { idNino: newIdNino }
    })
    
    cargarEntradas()
  }
})

const cargarEntradas = async () => {
  if (!ninoSeleccionadoId.value) return
  
  try {
    const hoy = new Date()
    const primerDiaMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1)
    const ultimoDiaMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0)
    
    const fechaDesde = `${primerDiaMes.getFullYear()}-${String(primerDiaMes.getMonth() + 1).padStart(2, '0')}-${String(primerDiaMes.getDate()).padStart(2, '0')}`
    const fechaHasta = `${ultimoDiaMes.getFullYear()}-${String(ultimoDiaMes.getMonth() + 1).padStart(2, '0')}-${String(ultimoDiaMes.getDate()).padStart(2, '0')}`
    
    entradas.value = await obtenerEntradas(ninoSeleccionadoId.value, fechaDesde, fechaHasta)
    
    buscarEntradaPorFecha()
  } catch (error) {
    console.error('Error al cargar entradas:', error)
    entradas.value = []
  }
}

const buscarEntradaPorFecha = () => {
  loadingEntrada.value = true
  
  const year = fechaSeleccionada.value.getFullYear()
  const month = String(fechaSeleccionada.value.getMonth() + 1).padStart(2, '0')
  const day = String(fechaSeleccionada.value.getDate()).padStart(2, '0')
  const fechaStr = `${year}-${month}-${day}`
  const entrada = entradas.value.find(e => e.fecha === fechaStr)
  
  entradaSeleccionada.value = entrada || null
  loadingEntrada.value = false
}

watch(fechaSeleccionada, () => {
  buscarEntradaPorFecha()
})

const cambiarNino = async () => {
  await cargarEntradas()
}

const seleccionarDia = (day) => {
  fechaSeleccionada.value = day.date
}

// Ir a crear niño
const irACrearNino = () => {
  router.push('/nino/nuevo')
}

// Ir a crear entrada
const irACrearEntrada = () => {
  let fecha
  
  if (fechaSeleccionada.value instanceof Date) {
    const year = fechaSeleccionada.value.getFullYear()
    const month = String(fechaSeleccionada.value.getMonth() + 1).padStart(2, '0')
    const day = String(fechaSeleccionada.value.getDate()).padStart(2, '0')
    fecha = `${year}-${month}-${day}`
  } else {
    fecha = fechaSeleccionada.value
  }
  
  router.push({
    path: '/entrada/nueva',
    query: {
      idNino: ninoSeleccionadoId.value,
      fecha: fecha,
      editar: 'false'
    }
  })
}

// Ir a editar entrada existente
const irAEditarEntrada = () => {
  const fecha = entradaSeleccionada.value.fecha
  
  router.push({
    path: '/entrada/nueva',
    query: {
      idNino: ninoSeleccionadoId.value,
      fecha: fecha,
      editar: 'true'
    }
  })
}
</script>

<style scoped>
/* Estilos adicionales para v-calendar */
:deep(.vc-container) {
  font-family: inherit;
}

:deep(.vc-day-content) {
  font-size: 0.875rem;
}
</style>
