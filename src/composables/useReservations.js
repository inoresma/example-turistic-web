import { ref, reactive, computed } from 'vue'

const reservation = reactive({
  cabinId: null,
  checkIn: null,
  checkOut: null,
  guests: 2,
  additionalServices: [],
  personalData: {
    name: '',
    email: '',
    phone: ''
  }
})

const cabinPrices = {
  bosque: 85000,
  valle: 120000,
  mirador: 200000,
  cielo: 150000
}

const additionalServicesPrices = {
  breakfast: 15000,
  dinner: 25000,
  basket: 20000,
  horseback: 35000,
  trekking: 30000,
  yoga: 20000,
  massage: 40000,
  spa: 50000,
  transfer: 45000
}

export function useReservations() {
  const nights = computed(() => {
    if (!reservation.checkIn || !reservation.checkOut) return 0
    const checkIn = new Date(reservation.checkIn)
    const checkOut = new Date(reservation.checkOut)
    const diffTime = Math.abs(checkOut - checkIn)
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  })
  
  const basePrice = computed(() => {
    if (!reservation.cabinId) return 0
    return cabinPrices[reservation.cabinId] * nights.value
  })
  
  const additionalServicesTotal = computed(() => {
    return reservation.additionalServices.reduce((total, serviceId) => {
      return total + (additionalServicesPrices[serviceId] || 0) * nights.value
    }, 0)
  })
  
  const discount = computed(() => {
    if (nights.value >= 7) {
      return (basePrice.value + additionalServicesTotal.value) * 0.1
    }
    return 0
  })
  
  const totalPrice = computed(() => {
    return basePrice.value + additionalServicesTotal.value - discount.value
  })
  
  const deposit = computed(() => {
    return totalPrice.value * 0.5
  })
  
  const resetReservation = () => {
    reservation.cabinId = null
    reservation.checkIn = null
    reservation.checkOut = null
    reservation.guests = 2
    reservation.additionalServices = []
    reservation.personalData = {
      name: '',
      email: '',
      phone: ''
    }
  }
  
  return {
    reservation,
    nights,
    basePrice,
    additionalServicesTotal,
    discount,
    totalPrice,
    deposit,
    resetReservation
  }
}

