<template>
  <section id="galeria" class="py-20 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="section-title">
        Descubre Nuestro Refugio
      </h2>
      
      <div class="max-w-6xl mx-auto">
        <div class="flex flex-wrap justify-center gap-2 mb-8">
          <button
            v-for="category in categories"
            :key="category.id"
            @click="activeFilter = category.id"
            class="px-6 py-2 rounded-lg font-semibold transition-colors"
            :class="activeFilter === category.id 
              ? 'bg-tierra-principal text-white' 
              : 'bg-beige-claro text-gray-700 hover:bg-beige-oscuro'"
          >
            {{ category.name }}
          </button>
        </div>
        
        <div class="columns-1 md:columns-2 lg:columns-3 gap-4">
          <div
            v-for="(image, index) in filteredImages"
            :key="index"
            @click="openLightbox(index)"
            class="mb-4 break-inside-avoid cursor-pointer group"
          >
            <img
              :src="image.url"
              :alt="image.alt"
              class="w-full rounded-lg shadow-md group-hover:shadow-xl transition-shadow"
              @error="handleImageError($event, image)"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
    
    <Lightbox
      :is-open="lightboxOpen"
      :images="filteredImages.map(img => img.url)"
      :initial-index="lightboxIndex"
      @close="lightboxOpen = false"
    />
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import Lightbox from '../ui/Lightbox.vue'

const activeFilter = ref('todas')
const lightboxOpen = ref(false)
const lightboxIndex = ref(0)

const categories = [
  { id: 'todas', name: 'Todas' },
  { id: 'exteriores', name: 'Exteriores' },
  { id: 'interiores', name: 'Interiores' },
  { id: 'paisajes', name: 'Paisajes' },
  { id: 'actividades', name: 'Actividades' },
  { id: 'gastronomia', name: 'Gastronomía' }
]

const images = [
  { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Exterior de cabaña con montañas', category: 'exteriores' },
  { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Sala interior acogedora', category: 'interiores' },
  { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Paisaje de montaña patagónica', category: 'paisajes' },
  { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Senderismo en la naturaleza', category: 'actividades' },
  { url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Gastronomía local patagónica', category: 'gastronomia' },
  { url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Terraza con jacuzzi y vista', category: 'exteriores' },
  { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80', alt: 'Dormitorio con vista panorámica', category: 'interiores' },
  { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Vista al lago cristalino', category: 'paisajes' },
  { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80', alt: 'Cabalgata por senderos naturales', category: 'actividades' },
  { url: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Parrilla al aire libre', category: 'gastronomia' },
  { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Fogón central al anochecer', category: 'exteriores' },
  { url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Cocina equipada moderna', category: 'interiores' }
]

const filteredImages = computed(() => {
  if (activeFilter.value === 'todas') {
    return images
  }
  return images.filter(img => img.category === activeFilter.value)
})

const openLightbox = (index) => {
  lightboxIndex.value = index
  lightboxOpen.value = true
}

const handleImageError = (event, image) => {
  const fallbackUrl = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  if (event.target.src !== fallbackUrl) {
    event.target.src = fallbackUrl
  }
}
</script>

<style scoped>
</style>

