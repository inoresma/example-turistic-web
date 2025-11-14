<template>
  <div class="calendar-widget">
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
        @click="selectDate(day)"
      >
        <span>{{ day.day }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: null
  },
  minDate: {
    type: String,
    default: null
  },
  maxDate: {
    type: String,
    default: null
  },
  disabledDates: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue'])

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
  } else {
    classes.push('hover:bg-gray-100')
    
    if (day.date === props.modelValue) {
      classes.push('bg-tierra-principal text-white')
    } else {
      classes.push('text-gray-700')
    }
    
    if (props.minDate && day.date < props.minDate) {
      classes.push('opacity-50 cursor-not-allowed')
    }
    
    if (props.maxDate && day.date > props.maxDate) {
      classes.push('opacity-50 cursor-not-allowed')
    }
    
    if (props.disabledDates.includes(day.date)) {
      classes.push('opacity-50 cursor-not-allowed line-through')
    }
  }
  
  return classes.join(' ')
}

const selectDate = (day) => {
  if (!day.isCurrentMonth) return
  if (props.minDate && day.date < props.minDate) return
  if (props.maxDate && day.date > props.maxDate) return
  if (props.disabledDates.includes(day.date)) return
  
  emit('update:modelValue', day.date)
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

