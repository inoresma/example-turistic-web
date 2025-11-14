<template>
  <section class="py-20 bg-beige-oscuro">
    <div class="container mx-auto px-4">
      <h2 class="section-title">
        Disponibilidad en Tiempo Real
      </h2>
      
      <div class="max-w-6xl mx-auto">
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">Selecciona una cabaña:</label>
          <select 
            v-model="selectedCabin"
            class="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
          >
            <option value="">Todas las cabañas</option>
            <option value="bosque">Cabaña del Bosque</option>
            <option value="valle">Cabaña del Valle</option>
            <option value="mirador">Cabaña del Mirador</option>
            <option value="cielo">Cabaña del Cielo</option>
          </select>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div class="flex items-center justify-between mb-4">
            <button 
              @click="previousMonth"
              class="p-2 hover:bg-gray-100 rounded"
              aria-label="Mes anterior"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h3 class="text-xl font-semibold">{{ monthYear }}</h3>
            <button 
              @click="nextMonth"
              class="p-2 hover:bg-gray-100 rounded"
              aria-label="Mes siguiente"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <div class="grid grid-cols-7 gap-1 mb-2">
            <div v-for="day in weekDays" :key="day" class="text-center text-sm font-semibold text-gray-600 py-2">
              {{ day }}
            </div>
          </div>
          
          <div class="grid grid-cols-7 gap-1">
            <div 
              v-for="day in calendarDays" 
              :key="day.date"
              class="aspect-square flex items-center justify-center text-sm rounded cursor-pointer transition-colors"
              :class="getDayClasses(day)"
            >
              <span>{{ day.day }}</span>
            </div>
          </div>
        </div>
        
        <div class="flex flex-wrap justify-center gap-4 mb-6">
          <div class="flex items-center space-x-2">
            <div class="w-4 h-4 bg-green-500 rounded"></div>
            <span class="text-sm">Disponible</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-4 h-4 bg-yellow-500 rounded"></div>
            <span class="text-sm">Últimas unidades</span>
          </div>
          <div class="flex items-center space-x-2">
            <div class="w-4 h-4 bg-red-500 rounded"></div>
            <span class="text-sm">Reservado</span>
          </div>
        </div>
        
        <div class="bg-white rounded-lg shadow-lg p-6">
          <h4 class="text-lg font-semibold mb-4">Información Importante</h4>
          <ul class="space-y-2 text-gray-700">
            <li>• <strong>Estadía mínima:</strong> 2 noches (3 en temporada alta)</li>
            <li>• <strong>Check-in:</strong> 15:00 hrs | <strong>Check-out:</strong> 11:00 hrs</li>
            <li>• <strong>Descuentos:</strong> 10% off por estadías de 7+ noches</li>
          </ul>
          
          <div class="mt-6 pt-6 border-t">
            <h4 class="text-lg font-semibold mb-4">Leyenda de Temporadas</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="p-4 bg-green-50 rounded-lg">
                <h5 class="font-semibold text-green-700 mb-2">Temporada Baja</h5>
                <p class="text-sm text-gray-600">Marzo - Noviembre</p>
              </div>
              <div class="p-4 bg-yellow-50 rounded-lg">
                <h5 class="font-semibold text-yellow-700 mb-2">Temporada Media</h5>
                <p class="text-sm text-gray-600">Diciembre, Febrero</p>
              </div>
              <div class="p-4 bg-red-50 rounded-lg">
                <h5 class="font-semibold text-red-700 mb-2">Temporada Alta</h5>
                <p class="text-sm text-gray-600">Enero</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAvailability } from '../../composables/useAvailability'

const { getDayStatus } = useAvailability()

const selectedCabin = ref('')
const currentDate = ref(new Date())
const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

const monthYear = computed(() => {
  return currentDate.value.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
})

const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startingDayOfWeek = firstDay.getDay()
  
  const days = []
  
  for (let i = 0; i < startingDayOfWeek; i++) {
    const prevDate = new Date(year, month, -i)
    days.push({
      date: prevDate.toISOString().split('T')[0],
      day: prevDate.getDate(),
      isCurrentMonth: false
    })
  }
  
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day)
    days.push({
      date: date.toISOString().split('T')[0],
      day: day,
      isCurrentMonth: true
    })
  }
  
  const remainingDays = 42 - days.length
  for (let day = 1; day <= remainingDays; day++) {
    const nextDate = new Date(year, month + 1, day)
    days.push({
      date: nextDate.toISOString().split('T')[0],
      day: day,
      isCurrentMonth: false
    })
  }
  
  return days
})

const getDayClasses = (day) => {
  const classes = []
  
  if (!day.isCurrentMonth) {
    classes.push('text-gray-300')
    return classes.join(' ')
  }
  
  classes.push('hover:bg-gray-100 text-gray-700')
  
  if (selectedCabin.value) {
    const status = getDayStatus(day.date, selectedCabin.value)
    if (status === 'available') {
      classes.push('bg-green-100 hover:bg-green-200')
    } else if (status === 'last-units') {
      classes.push('bg-yellow-100 hover:bg-yellow-200')
    } else if (status === 'reserved') {
      classes.push('bg-red-100 hover:bg-red-200')
    }
  } else {
    const allCabins = ['bosque', 'valle', 'mirador', 'cielo']
    const statuses = allCabins.map(cabinId => getDayStatus(day.date, cabinId))
    
    const hasReserved = statuses.some(s => s === 'reserved')
    const hasLastUnits = statuses.some(s => s === 'last-units')
    const allAvailable = statuses.every(s => s === 'available')
    
    if (hasReserved) {
      classes.push('bg-red-100 hover:bg-red-200')
    } else if (hasLastUnits) {
      classes.push('bg-yellow-100 hover:bg-yellow-200')
    } else if (allAvailable) {
      classes.push('bg-green-100 hover:bg-green-200')
    } else {
      classes.push('bg-gray-50')
    }
  }
  
  return classes.join(' ')
}

const previousMonth = () => {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() - 1, 1)
}

const nextMonth = () => {
  currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() + 1, 1)
}
</script>

<style scoped>
</style>

