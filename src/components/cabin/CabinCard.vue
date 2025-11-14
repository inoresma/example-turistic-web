<template>
  <article class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
    <div class="relative">
      <div class="h-64 bg-cover bg-center relative transition-all duration-300" :style="{ backgroundImage: `url('${cabin.images[currentImageIndex]}')` }">
        <div class="absolute top-4 right-4">
          <span 
            class="px-3 py-1.5 rounded-full text-xs font-semibold shadow-md"
            :class="cabin.available ? 'bg-green-500 text-white' : 'bg-red-500 text-white'"
          >
            {{ cabin.available ? 'Disponible' : 'Reservada' }}
          </span>
        </div>
      </div>
      
      <div v-if="cabin.images.length > 1" class="flex space-x-2 p-3 bg-white/95 backdrop-blur-sm">
        <button 
          v-for="(img, index) in cabin.images.slice(0, 4)"
          :key="index"
          @click="currentImageIndex = index"
          class="flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition-all"
          :class="currentImageIndex === index ? 'border-tierra-principal shadow-md' : 'border-gray-200 hover:border-gray-300'"
        >
          <img 
            :src="img" 
            :alt="`${cabin.name} imagen ${index + 1}`" 
            class="w-full h-full object-cover"
            @error="handleImageError($event, index)"
            loading="lazy"
          />
        </button>
      </div>
    </div>
    
    <div class="p-6 flex flex-col flex-grow">
      <h3 class="text-2xl font-bold text-verde-principal mb-3">{{ cabin.name }}</h3>
      <p class="text-gray-600 mb-4 leading-relaxed">{{ cabin.description }}</p>
      
      <div class="flex items-center justify-between mb-5 text-sm text-gray-600">
        <span class="flex items-center space-x-1">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span>{{ cabin.capacity }}</span>
        </span>
        <span class="flex items-center space-x-1">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          </svg>
          <span>{{ cabin.surface }}</span>
        </span>
      </div>
      
      <div class="mb-5 flex-grow">
        <h4 class="font-semibold text-gray-800 mb-3">Características:</h4>
        <ul class="grid grid-cols-2 gap-2 text-sm text-gray-600">
          <li v-for="feature in cabin.features" :key="feature" class="flex items-start">
            <svg class="w-4 h-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span>{{ feature }}</span>
          </li>
        </ul>
      </div>
      
      <div v-if="cabin.extras" class="mb-5 p-3 bg-beige-claro rounded-lg text-sm text-gray-700">
        <p class="font-semibold mb-1">Extras:</p>
        <p>{{ cabin.extras }}</p>
      </div>
      
      <div class="mb-6 pt-4 border-t border-gray-200">
        <div class="flex items-baseline space-x-2">
          <span class="text-3xl font-bold text-tierra-principal">{{ formatPrice(cabin.price) }}</span>
          <span class="text-gray-500 text-sm">/noche</span>
        </div>
      </div>
      
      <div class="flex space-x-3 mt-auto">
        <button 
          @click="$emit('view-details', cabin)"
          class="flex-1 px-4 py-3 border-2 border-tierra-principal text-tierra-principal rounded-lg font-semibold hover:bg-tierra-principal hover:text-white transition-all duration-200"
        >
          Ver detalles
        </button>
        <button 
          @click="$emit('reserve', cabin)"
          class="flex-1 px-4 py-3 bg-tierra-principal text-white rounded-lg font-semibold hover:bg-tierra-secundario transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Reservar
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { ref } from 'vue'
import { formatPrice } from '../../utils/formatPrice'

const props = defineProps({
  cabin: {
    type: Object,
    required: true
  }
})

defineEmits(['view-details', 'reserve'])

const currentImageIndex = ref(0)

const handleImageError = (event, index) => {
  const fallbackImages = [
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&w=800',
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&w=800',
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&w=800',
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&w=800'
  ]
  if (event.target.src !== fallbackImages[index % fallbackImages.length]) {
    event.target.src = fallbackImages[index % fallbackImages.length]
  }
}
</script>

<style scoped>
</style>

