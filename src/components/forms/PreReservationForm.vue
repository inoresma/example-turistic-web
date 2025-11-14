<template>
  <div>
    <div class="mb-6">
      <div class="flex items-center justify-between mb-2">
        <div 
          v-for="(step, index) in steps"
          :key="index"
          class="flex items-center flex-1"
        >
          <div class="flex items-center">
            <div 
              class="w-10 h-10 rounded-full flex items-center justify-center font-semibold"
              :class="getStepClass(index)"
            >
              {{ index + 1 }}
            </div>
            <span 
              class="ml-2 text-sm font-medium hidden md:block"
              :class="currentStep >= index ? 'text-gray-900' : 'text-gray-400'"
            >
              {{ step }}
            </span>
          </div>
          <div v-if="index < steps.length - 1" class="flex-1 h-1 mx-2 bg-gray-200">
            <div 
              class="h-1 bg-tierra-principal transition-all"
              :style="{ width: currentStep > index ? '100%' : '0%' }"
            ></div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="bg-beige-claro rounded-lg p-6">
      <div v-if="currentStep === 0">
        <h3 class="text-xl font-semibold mb-4">Fechas y Cabaña</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Check-in</label>
            <input 
              type="date" 
              v-model="reservation.checkIn"
              :min="minDate"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Check-out</label>
            <input 
              type="date" 
              v-model="reservation.checkOut"
              :min="reservation.checkIn || minDate"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
            />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Cabaña</label>
          <select 
            v-model="reservation.cabinId"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
          >
            <option value="">Selecciona una cabaña</option>
            <option value="bosque">Cabaña del Bosque - 85.000 CLP/noche</option>
            <option value="valle">Cabaña del Valle - 120.000 CLP/noche</option>
            <option value="mirador">Cabaña del Mirador - 200.000 CLP/noche</option>
            <option value="cielo">Cabaña del Cielo - 150.000 CLP/noche</option>
          </select>
        </div>
      </div>
      
      <div v-if="currentStep === 1">
        <h3 class="text-xl font-semibold mb-4">Datos Personales</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
            <input 
              type="text" 
              v-model="reservation.personalData.name"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input 
              type="email" 
              v-model="reservation.personalData.email"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
            <input 
              type="tel" 
              v-model="reservation.personalData.phone"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">N° de Huéspedes</label>
            <select 
              v-model="reservation.guests"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
            >
              <option v-for="n in 10" :key="n" :value="n">{{ n }} {{ n === 1 ? 'huésped' : 'huéspedes' }}</option>
            </select>
          </div>
        </div>
      </div>
      
      <div v-if="currentStep === 2">
        <h3 class="text-xl font-semibold mb-4">Servicios Adicionales</h3>
        <div class="space-y-3">
          <label 
            v-for="service in additionalServices"
            :key="service.id"
            class="flex items-center space-x-3 p-3 bg-white rounded-lg cursor-pointer hover:bg-gray-50"
          >
            <input 
              type="checkbox" 
              :value="service.id"
              v-model="reservation.additionalServices"
              class="w-5 h-5 text-tierra-principal focus:ring-tierra-principal"
            />
            <div class="flex-1">
              <span class="font-medium">{{ service.name }}</span>
              <span class="text-sm text-gray-600 ml-2">{{ formatPrice(service.price) }}/noche</span>
            </div>
          </label>
        </div>
      </div>
      
      <div v-if="currentStep === 3">
        <h3 class="text-xl font-semibold mb-4">Resumen de Reserva</h3>
        <div class="bg-white p-4 rounded-lg space-y-3 mb-4">
          <div class="flex justify-between">
            <span>Cabaña:</span>
            <span class="font-semibold">{{ getCabinName() }}</span>
          </div>
          <div class="flex justify-between">
            <span>Check-in:</span>
            <span class="font-semibold">{{ reservation.checkIn }}</span>
          </div>
          <div class="flex justify-between">
            <span>Check-out:</span>
            <span class="font-semibold">{{ reservation.checkOut }}</span>
          </div>
          <div class="flex justify-between">
            <span>Huéspedes:</span>
            <span class="font-semibold">{{ reservation.guests }}</span>
          </div>
          <div class="flex justify-between">
            <span>Noches:</span>
            <span class="font-semibold">{{ nights }}</span>
          </div>
          <div class="border-t pt-3">
            <div class="flex justify-between mb-2">
              <span>Subtotal:</span>
              <span>{{ formatPrice(basePrice) }}</span>
            </div>
            <div v-if="additionalServicesTotal > 0" class="flex justify-between mb-2">
              <span>Servicios adicionales:</span>
              <span>{{ formatPrice(additionalServicesTotal) }}</span>
            </div>
            <div v-if="discount > 0" class="flex justify-between text-green-600 mb-2">
              <span>Descuento (7+ noches):</span>
              <span>-{{ formatPrice(discount) }}</span>
            </div>
            <div class="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total:</span>
              <span>{{ formatPrice(totalPrice) }}</span>
            </div>
            <div class="flex justify-between text-tierra-principal font-semibold mt-2">
              <span>Abono (50%):</span>
              <span>{{ formatPrice(deposit) }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div class="flex justify-between mt-6">
        <button 
          v-if="currentStep > 0"
          @click="currentStep--"
          type="button"
          class="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
        >
          Anterior
        </button>
        <div v-else></div>
        <button 
          v-if="currentStep < steps.length - 1"
          @click="nextStep"
          type="button"
          class="px-6 py-2 bg-tierra-principal text-white rounded-lg font-semibold hover:bg-tierra-secundario transition-colors"
        >
          Siguiente
        </button>
        <button 
          v-else
          @click="submitReservation"
          type="button"
          class="px-6 py-2 bg-tierra-principal text-white rounded-lg font-semibold hover:bg-tierra-secundario transition-colors"
        >
          Enviar Solicitud de Reserva
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useReservations } from '../../composables/useReservations'
import { formatPrice } from '../../utils/formatPrice'

const { reservation, nights, basePrice, additionalServicesTotal, discount, totalPrice, deposit } = useReservations()

const currentStep = ref(0)
const steps = ['Fechas y Cabaña', 'Datos Personales', 'Servicios', 'Resumen']

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const additionalServices = [
  { id: 'breakfast', name: 'Desayuno continental', price: 15000 },
  { id: 'dinner', name: 'Cena parrillera', price: 25000 },
  { id: 'basket', name: 'Canasta productos locales', price: 20000 },
  { id: 'horseback', name: 'Cabalgatas guiadas', price: 35000 },
  { id: 'trekking', name: 'Trekking guiado', price: 30000 },
  { id: 'yoga', name: 'Clases de yoga', price: 20000 },
  { id: 'massage', name: 'Masajes en cabaña', price: 40000 },
  { id: 'spa', name: 'Spa móvil', price: 50000 },
  { id: 'transfer', name: 'Transfer aeropuerto', price: 45000 }
]

const getStepClass = (index) => {
  if (currentStep.value > index) {
    return 'bg-tierra-principal text-white'
  } else if (currentStep.value === index) {
    return 'bg-tierra-principal text-white'
  } else {
    return 'bg-gray-200 text-gray-600'
  }
}

const getCabinName = () => {
  const names = {
    bosque: 'Cabaña del Bosque',
    valle: 'Cabaña del Valle',
    mirador: 'Cabaña del Mirador',
    cielo: 'Cabaña del Cielo'
  }
  return names[reservation.cabinId] || '-'
}

const nextStep = () => {
  if (currentStep.value === 0 && (!reservation.checkIn || !reservation.checkOut || !reservation.cabinId)) {
    alert('Por favor completa todos los campos')
    return
  }
  if (currentStep.value === 1 && (!reservation.personalData.name || !reservation.personalData.email || !reservation.personalData.phone)) {
    alert('Por favor completa todos los datos personales')
    return
  }
  currentStep.value++
}

const submitReservation = () => {
  alert('¡Solicitud de reserva enviada! Te contactaremos pronto para confirmar.')
}
</script>

<style scoped>
</style>

