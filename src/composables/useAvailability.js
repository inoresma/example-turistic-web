import { ref, reactive } from 'vue'

const availability = reactive({
  cabins: {
    'bosque': {
      id: 'bosque',
      name: 'Cabaña del Bosque',
      available: true
    },
    'valle': {
      id: 'valle',
      name: 'Cabaña del Valle',
      available: true
    },
    'mirador': {
      id: 'mirador',
      name: 'Cabaña del Mirador',
      available: true
    },
    'cielo': {
      id: 'cielo',
      name: 'Cabaña del Cielo',
      available: true
    }
  },
  calendar: {}
})

const generateCalendarData = () => {
  const today = new Date()
  const calendarData = {}
  
  for (let i = 0; i < 90; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    const dateStr = date.toISOString().split('T')[0]
    
    Object.keys(availability.cabins).forEach(cabinId => {
      if (!calendarData[dateStr]) {
        calendarData[dateStr] = {}
      }
      
      const random = Math.random()
      if (random > 0.7) {
        calendarData[dateStr][cabinId] = 'reserved'
      } else if (random > 0.5) {
        calendarData[dateStr][cabinId] = 'last-units'
      } else {
        calendarData[dateStr][cabinId] = 'available'
      }
    })
  }
  
  availability.calendar = calendarData
}

generateCalendarData()

export function useAvailability() {
  const checkAvailability = (cabinId, checkIn, checkOut) => {
    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)
    const dates = []
    
    for (let d = new Date(checkInDate); d < checkOutDate; d.setDate(d.getDate() + 1)) {
      dates.push(d.toISOString().split('T')[0])
    }
    
    return dates.every(date => {
      const dayData = availability.calendar[date]
      if (!dayData) return true
      const cabinStatus = dayData[cabinId]
      return cabinStatus === 'available' || cabinStatus === 'last-units'
    })
  }
  
  const getDayStatus = (date, cabinId) => {
    const dateStr = typeof date === 'string' ? date : date.toISOString().split('T')[0]
    const dayData = availability.calendar[dateStr]
    if (!dayData) return 'available'
    return dayData[cabinId] || 'available'
  }
  
  return {
    availability,
    checkAvailability,
    getDayStatus
  }
}

