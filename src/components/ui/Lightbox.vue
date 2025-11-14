<template>
  <div 
    v-if="isOpen"
    class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
    @click.self="close"
  >
    <button 
      @click="close"
      class="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
      aria-label="Cerrar"
    >
      <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
    
    <button 
      v-if="images.length > 1"
      @click="previousImage"
      class="absolute left-4 text-white hover:text-gray-300 transition-colors"
      aria-label="Imagen anterior"
    >
      <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    
    <button 
      v-if="images.length > 1"
      @click="nextImage"
      class="absolute right-4 text-white hover:text-gray-300 transition-colors"
      aria-label="Imagen siguiente"
    >
      <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
    
    <div class="max-w-7xl mx-auto px-4">
      <img 
        :src="images[currentIndex]" 
        :alt="`Imagen ${currentIndex + 1}`"
        class="max-h-[90vh] max-w-full mx-auto object-contain"
      />
      <div v-if="images.length > 1" class="text-white text-center mt-4">
        {{ currentIndex + 1 }} / {{ images.length }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false
  },
  images: {
    type: Array,
    default: () => []
  },
  initialIndex: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['close'])

const currentIndex = ref(props.initialIndex)

watch(() => props.initialIndex, (newIndex) => {
  currentIndex.value = newIndex
})

watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    currentIndex.value = props.initialIndex
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % props.images.length
}

const previousImage = () => {
  currentIndex.value = currentIndex.value === 0 ? props.images.length - 1 : currentIndex.value - 1
}

const close = () => {
  emit('close')
}

const handleKeydown = (e) => {
  if (!props.isOpen) return
  
  if (e.key === 'Escape') {
    close()
  } else if (e.key === 'ArrowRight') {
    nextImage()
  } else if (e.key === 'ArrowLeft') {
    previousImage()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
</style>

