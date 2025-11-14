<template>
  <div class="bg-white rounded-lg shadow-xl p-6 max-w-4xl mx-auto">
    <h3 class="text-2xl font-bold text-gray-800 mb-6">Reserva Rápida</h3>
    <form @submit.prevent="checkAvailability" class="grid grid-cols-1 md:grid-cols-5 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Check-in</label>
        <input 
          type="date" 
          v-model="checkIn"
          :min="minDate"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Check-out</label>
        <input 
          type="date" 
          v-model="checkOut"
          :min="checkIn || minDate"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Huéspedes</label>
        <select 
          v-model="guests"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
        >
          <option v-for="n in 10" :key="n" :value="n">{{ n }} {{ n === 1 ? 'huésped' : 'huéspedes' }}</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">Cabaña</label>
        <select 
          v-model="cabinType"
          required
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
        >
          <option value="">Todas</option>
          <option value="bosque">Cabaña del Bosque</option>
          <option value="valle">Cabaña del Valle</option>
          <option value="mirador">Cabaña del Mirador</option>
          <option value="cielo">Cabaña del Cielo</option>
        </select>
      </div>
      <div class="flex items-end">
        <button 
          type="submit"
          class="w-full px-6 py-2 bg-tierra-principal text-white rounded-lg font-semibold hover:bg-tierra-secundario transition-colors"
        >
          Verificar Disponibilidad
        </button>
      </div>
    </form>
    <p class="text-xs text-gray-500 mt-4 text-center">
      Cancelación flexible hasta 48hrs antes
    </p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const checkIn = ref('')
const checkOut = ref('')
const guests = ref(2)
const cabinType = ref('')

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const checkAvailability = () => {
  router.push({
    path: '/reservas',
    query: {
      checkIn: checkIn.value,
      checkOut: checkOut.value,
      guests: guests.value,
      cabin: cabinType.value
    }
  })
}
</script>

<style scoped>
</style>

