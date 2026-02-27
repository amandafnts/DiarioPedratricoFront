<template>
  <AppLayout titulo="Historial">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-6xl mx-auto bg-teal-100 rounded-lg shadow-md p-8">
        <div class="mb-6 no-print">
          <label for="nino-selector" class="block text-sm font-medium text-teal-800 mb-2">
            Seleccionar niño
          </label>
          <select
            id="nino-selector"
            v-model="ninoSeleccionadoId"
            class="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
          >
            <option disabled value="">Seleccione un niño</option>
            <option v-for="nino in ninos" :key="nino.idNino" :value="nino.idNino">
              {{ nino.nombreCompleto }}
            </option>
          </select>
        </div>

        <div class="mb-6 no-print">
          <div class="flex items-center justify-center gap-4">
            <button
              @click="mesAnterior"
              class="p-2 hover:bg-gray-100 rounded-lg transition"
              title="Mes anterior"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
              </svg>
            </button>
            <h2 class="text-xl font-semibold text-teal-950 min-w-[200px] text-center">
              {{ nombreMesActual }}
            </h2>
            <button
              @click="mesSiguiente"
              class="p-2 hover:bg-gray-100 rounded-lg transition"
              title="Mes siguiente"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="mb-6 no-print">
          <label for="semana-selector" class="block text-sm font-medium text-teal-800 mb-2">
            Seleccionar semana
          </label>
          <select
            id="semana-selector"
            v-model="semanaSeleccionada"
            class="w-full md:w-96 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-950 focus:border-transparent outline-none transition"
          >
            <option :value="null">-- Seleccione una semana --</option>
            <option v-for="(semana, index) in semanas" :key="index" :value="index">
              {{ semana.label }}
            </option>
          </select>
        </div>

        <div class="mb-8 no-print">
          <h3 class="text-lg font-semibold text-teal-950 mb-4">Seleccionar información a incluir</h3>
          
          <div class="space-y-3">
            <!-- Seleccionar todo -->
            <label class="flex items-center font-medium">
              <input
                type="checkbox"
                v-model="seleccionarTodo"
                @change="toggleSeleccionarTodo"
                class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span class="ml-2 text-teal-800">Seleccionar todo</span>
            </label>

            <div class="border-t pt-3"></div>

            <div>
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="elementos.sintomas"
                  class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span class="ml-2 text-teal-800">Síntomas</span>
              </label>
              <label v-if="elementos.sintomas" class="flex items-center ml-6 mt-2">
                <input
                  type="checkbox"
                  v-model="elementos.observacionesSintomas"
                  class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span class="ml-2 text-teal-900 text-sm">Incluir observaciones adicionales</span>
              </label>
            </div>

            <label class="flex items-center">
              <input
                type="checkbox"
                v-model="elementos.rutinas"
                class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span class="ml-2 text-teal-800">Rutinas (sueño y alimentación)</span>
            </label>

            <label class="flex items-center">
              <input
                type="checkbox"
                v-model="elementos.medicamentos"
                class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span class="ml-2 text-teal-800">Medicamentos</span>
            </label>

            <label class="flex items-center">
              <input
                type="checkbox"
                v-model="elementos.citasMedicas"
                class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span class="ml-2 text-teal-800">Citas médicas</span>
            </label>

            <label class="flex items-center">
              <input
                type="checkbox"
                v-model="elementos.notas"
                class="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span class="ml-2 text-teal-800">Notas</span>
            </label>
          </div>
        </div>

        <!-- Vista Previa del Informe -->
        <div v-if="mostrarVistaPrevia" class="mb-8">
          <div class="border-t-2 border-gray-300 pt-6">
            <h3 class="text-xl font-bold text-teal-950 mb-4 no-print">Vista Previa del Informe</h3>
            
            <div v-if="cargandoEntradas" class="text-center py-8 no-print">
              <p class="text-gray-600">Cargando información...</p>
            </div>

            <div v-else id="informe-contenido" class="space-y-6">
              <div v-if="ninoSeleccionado" class="bg-gray-50 p-6 rounded-lg mb-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p class="text-sm font-medium text-teal-900">Nombre Completo:</p>
                    <p class="text-gray-800">{{ ninoSeleccionado.nombreCompleto }}</p>
                  </div>
                  <div>
                    <p class="text-sm font-medium text-teal-900">Fecha de Nacimiento:</p>
                    <p class="text-gray-800">{{ formatearFechaNacimiento(ninoSeleccionado.fechaNacimiento) }}</p>
                  </div>
                  <div v-if="ninoSeleccionado.alergias">
                    <p class="text-sm font-medium text-teal-900">Alergias:</p>
                    <p class="text-gray-800">{{ ninoSeleccionado.alergias }}</p>
                  </div>
                  <div v-if="ninoSeleccionado.observaciones">
                    <p class="text-sm font-medium text-teal-900">Observaciones:</p>
                    <p class="text-gray-800">{{ ninoSeleccionado.observaciones }}</p>
                  </div>
                </div>
              </div>

              <div v-for="dia in diasDeLaSemana" :key="dia.fecha">
                <div v-if="dia.entrada" class="border-b pb-4">
                  <h4 class="text-lg font-semibold text-teal-950 mb-3">
                    {{ formatearFechaDia(dia.fecha) }}
                  </h4>
                  
                  <div class="pl-4 space-y-3">
                  <div v-if="elementos.sintomas && (dia.entrada.sintomas?.length > 0 || dia.entrada.observacionesSintomas)">
                    <p class="font-medium text-teal-900">Síntomas:</p>
                    <ul v-if="dia.entrada.sintomas?.length > 0" class="list-disc list-inside text-gray-600 ml-2">
                      <li v-for="sintoma in dia.entrada.sintomas" :key="sintoma.sintoma">
                        {{ mapearSintomaParaMostrar(sintoma.sintoma) }}
                      </li>
                    </ul>
                    <p v-if="elementos.observacionesSintomas && dia.entrada.observacionesSintomas" class="text-gray-600 ml-2 mt-1">
                      <span class="italic">Observaciones:</span> {{ dia.entrada.observacionesSintomas }}
                    </p>
                  </div>

                  <div v-if="elementos.rutinas && (dia.entrada.horasSueno || dia.entrada.alimentacion)">
                    <p class="font-medium text-teal-900">Rutinas:</p>
                    <p v-if="dia.entrada.horasSueno" class="text-gray-600 ml-2">
                      Horas de sueño: {{ dia.entrada.horasSueno }} horas
                    </p>
                    <p v-if="dia.entrada.alimentacion" class="text-gray-600 ml-2">
                      Alimentación: {{ dia.entrada.alimentacion }}
                    </p>
                  </div>

                  <div v-if="elementos.medicamentos && dia.entrada.medicamentos?.length > 0">
                    <p class="font-medium text-teal-900">Medicamentos:</p>
                    <ul class="list-disc list-inside text-gray-600 ml-2">
                      <li v-for="(med, idx) in dia.entrada.medicamentos" :key="idx">
                        {{ med.nombre }} - {{ med.dosis }} a las {{ med.hora }}
                      </li>
                    </ul>
                  </div>

                  <div v-if="elementos.citasMedicas && dia.entrada.citasMedicas?.length > 0">
                    <p class="font-medium text-teal-900">Citas médicas:</p>
                    <ul class="list-disc list-inside text-gray-600 ml-2">
                      <li v-for="(cita, idx) in dia.entrada.citasMedicas" :key="idx">
                        {{ cita.tipoCita || 'Cita' }} - {{ cita.fecha }} a las {{ cita.hora }}
                        <span v-if="cita.centro"> en {{ cita.centro }}</span>
                      </li>
                    </ul>
                  </div>

                  <div v-if="elementos.notas && dia.entrada.notas">
                    <p class="font-medium text-teal-900">Notas:</p>
                    <p class="text-gray-600 ml-2">{{ dia.entrada.notas }}</p>
                  </div>

                  <p v-if="!tieneAlgunDatoParaMostrar(dia.entrada)" class="text-gray-500 italic">
                    Sin información seleccionada para mostrar
                  </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex gap-4 mt-8 justify-center no-print">
            <button
              @click="imprimirPDF"
              class="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition flex items-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
              </svg>
              Imprimir PDF
            </button>
            <button
              @click="descargarPDF"
              class="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition flex items-center gap-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              Descargar PDF
            </button>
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
import AppLayout from '@/components/AppLayout.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const ninos = ref([])
const ninoSeleccionadoId = ref(null)
const mesActual = ref(new Date())
const semanaSeleccionada = ref(null)
const cargandoEntradas = ref(false)
const entradas = ref([])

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

const elementos = ref({
  sintomas: false,
  observacionesSintomas: false,
  rutinas: false,
  medicamentos: false,
  citasMedicas: false,
  notas: false
})

const seleccionarTodo = ref(false)

const ninoSeleccionado = computed(() => {
  return ninos.value.find(n => n.idNino === ninoSeleccionadoId.value)
})

const nombreMesActual = computed(() => {
  const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
  return `${meses[mesActual.value.getMonth()]} ${mesActual.value.getFullYear()}`
})

const semanas = computed(() => {
  const lista = []
  const year = mesActual.value.getFullYear()
  const month = mesActual.value.getMonth()
  
  // Primer día del mes
  let fecha = new Date(year, month, 1)
  
  const diaSemana = fecha.getDay() // 0 = Domingo, 1 = Lunes, ..., 6 = Sábado
  const diasHastaLunes = diaSemana === 0 ? 6 : diaSemana - 1
  fecha.setDate(fecha.getDate() - diasHastaLunes)
  
  let numeroSemana = 1
  
  // Generar semanas hasta que salgamos del mes
  while (fecha.getMonth() === month || numeroSemana === 1) {
    const inicioSemana = new Date(fecha)
    const finSemana = new Date(fecha)
    finSemana.setDate(finSemana.getDate() + 6) // Domingo
    
    const mesesCortos = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 
                         'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
    const label = `Semana ${numeroSemana} (${inicioSemana.getDate()}-${finSemana.getDate()} ${mesesCortos[month]})`
    
    lista.push({
      numero: numeroSemana,
      label,
      inicio: new Date(inicioSemana),
      fin: new Date(finSemana)
    })
    
    // Avanzar a la siguiente semana
    fecha.setDate(fecha.getDate() + 7)
    numeroSemana++
    
    if (fecha.getMonth() !== month && numeroSemana > 1) break
  }
  
  return lista
})

const mostrarVistaPrevia = computed(() => {
  const tieneAlgunCheckbox = elementos.value.sintomas ||
                             elementos.value.rutinas ||
                             elementos.value.medicamentos ||
                             elementos.value.citasMedicas ||
                             elementos.value.notas
  
  return semanaSeleccionada.value !== null && tieneAlgunCheckbox
})

const diasDeLaSemana = computed(() => {
  if (semanaSeleccionada.value === null) return []
  
  const semana = semanas.value[semanaSeleccionada.value]
  if (!semana) return []
  
  const dias = []
  const fecha = new Date(semana.inicio)
  
  // Generar los 7 días de la semana
  for (let i = 0; i < 7; i++) {
    const fechaStr = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`
    const entrada = entradas.value.find(e => e.fecha === fechaStr)
    
    dias.push({
      fecha: fechaStr,
      entrada: entrada || null
    })
    
    fecha.setDate(fecha.getDate() + 1)
  }
  
  return dias
})

const toggleSeleccionarTodo = () => {
  const valor = seleccionarTodo.value
  elementos.value.sintomas = valor
  elementos.value.observacionesSintomas = valor
  elementos.value.rutinas = valor
  elementos.value.medicamentos = valor
  elementos.value.citasMedicas = valor
  elementos.value.notas = valor
}

const mesAnterior = () => {
  mesActual.value = new Date(mesActual.value.getFullYear(), mesActual.value.getMonth() - 1, 1)
  semanaSeleccionada.value = null
}

const mesSiguiente = () => {
  mesActual.value = new Date(mesActual.value.getFullYear(), mesActual.value.getMonth() + 1, 1)
  semanaSeleccionada.value = null
}

const formatearFechaDia = (fecha) => {
  const [year, month, day] = fecha.split('-')
  const fechaObj = new Date(year, month - 1, day)
  const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 
                 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
  
  return `${dias[fechaObj.getDay()]}, ${day} de ${meses[month - 1]} de ${year}`
}

const formatearFechaNacimiento = (fecha) => {
  const [year, month, day] = fecha.split('-')
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 
                 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
  
  return `${day} de ${meses[parseInt(month) - 1]} de ${year}`
}

const mapearSintomaParaMostrar = (sintoma) => {
  return mostrarSintoma[sintoma] || sintoma
}

const tieneAlgunDatoParaMostrar = (entrada) => {
  if (!entrada) return false
  
  if (elementos.value.sintomas && entrada.sintomas?.length > 0) return true
  if (elementos.value.observacionesSintomas && entrada.observacionesSintomas) return true
  if (elementos.value.rutinas && (entrada.horasSueno || entrada.alimentacion)) return true
  if (elementos.value.medicamentos && entrada.medicamentos?.length > 0) return true
  if (elementos.value.citasMedicas && entrada.citasMedicas?.length > 0) return true
  if (elementos.value.notas && entrada.notas) return true
  
  return false
}

const cargarEntradasSemana = async () => {
  if (semanaSeleccionada.value === null || !ninoSeleccionadoId.value) return
  
  const semana = semanas.value[semanaSeleccionada.value]
  if (!semana) return
  
  cargandoEntradas.value = true
  
  try {
    const fechaDesde = `${semana.inicio.getFullYear()}-${String(semana.inicio.getMonth() + 1).padStart(2, '0')}-${String(semana.inicio.getDate()).padStart(2, '0')}`
    const fechaHasta = `${semana.fin.getFullYear()}-${String(semana.fin.getMonth() + 1).padStart(2, '0')}-${String(semana.fin.getDate()).padStart(2, '0')}`
    
    entradas.value = await obtenerEntradas(ninoSeleccionadoId.value, fechaDesde, fechaHasta)
  } catch (error) {
    console.error('Error al cargar entradas:', error)
    entradas.value = []
  } finally {
    cargandoEntradas.value = false
  }
}

const imprimirPDF = () => {
  window.print()
}

const descargarPDF = () => {
  // Por ahora usaremos window.print() que permite guardar como PDF
  // En el futuro se puede implementar con una librería
  window.print()
}

// Cargar datos cuando se selecciona una semana
watch(semanaSeleccionada, () => {
  if (semanaSeleccionada.value !== null && ninoSeleccionadoId.value) {
    cargarEntradasSemana()
  }
})

// Al cambiar de niño, resetear selecciones
watch(ninoSeleccionadoId, (newId, oldId) => {
  if (newId && newId !== oldId) {
    semanaSeleccionada.value = null
    entradas.value = []
  }
})

onMounted(async () => {
  const idUsuario = authStore.idUsuario
  
  console.log('HistorialView - idUsuario:', idUsuario)
  
  if (!idUsuario) {
    router.push('/error')
    return
  }
  
  try {
    ninos.value = await listarNinos(idUsuario)
    
    console.log('HistorialView - Niños cargados:', ninos.value)
    console.log('HistorialView - Primer niño:', ninos.value[0])
    
    if (ninos.value.length > 0) {
      if (route.query.idNino) {
        const idFromQuery = parseInt(route.query.idNino)
        if (ninos.value.find(n => n.idNino === idFromQuery)) {
          ninoSeleccionadoId.value = idFromQuery
        } else {
          ninoSeleccionadoId.value = ninos.value[0].idNino
        }
      }
      else {
        ninoSeleccionadoId.value = ninos.value[0].idNino
      }
      
      console.log('HistorialView - Niño seleccionado:', ninoSeleccionadoId.value)
    }
  } catch (error) {
    console.error('Error al cargar niños:', error)
    router.push('/error')
  }
})
</script>

<style scoped>
@media print {
  /* Ocultar elementos con clase no-print */
  .no-print {
    display: none !important;
  }
  
  /* Ocultar completamente el layout de AppLayout */
  :deep(aside),
  :deep(header),
  :deep(nav),
  :deep(.sidebar),
  :deep(.app-header) {
    display: none !important;
  }
  
  /* Asegurar que el main content ocupe todo */
  :deep(main) {
    margin: 0 !important;
    padding: 0 !important;
    width: 100% !important;
  }
  
  /* Ajustar el contenedor para impresión */
  .container {
    max-width: 100% !important;
    padding: 0 !important;
    margin: 0 !important;
  }
  
  .max-w-6xl {
    max-width: 100% !important;
    box-shadow: none !important;
    padding: 20px !important;
    margin: 0 !important;
  }
  
  /* Asegurar que el informe ocupe todo el ancho */
  #informe-contenido {
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  
  .border-b {
    page-break-inside: avoid;
  }
  
  /* Ocultar bordes decorativos */
  .border-t-2 {
    border-top: none !important;
    padding-top: 0 !important;
  }
  
  :deep(body) {
    margin: 0 !important;
    padding: 0 !important;
  }
}
</style>
