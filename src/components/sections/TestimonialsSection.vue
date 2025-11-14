<template>
  <section class="py-20 bg-beige-oscuro">
    <div class="container mx-auto px-4">
      <h2 class="section-title">
        Lo Que Dicen Nuestros Huéspedes
      </h2>
      <p class="text-lg text-gray-600 text-center mb-12">
        ⭐ 4.9/5 basado en 298 reseñas
      </p>
      
      <div class="max-w-6xl mx-auto">
        <div class="relative">
          <div class="overflow-hidden">
            <div 
              class="flex transition-transform duration-500 ease-in-out"
              :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
            >
              <div 
                v-for="(testimonial, index) in testimonials"
                :key="index"
                class="min-w-full px-4"
              >
                <div class="bg-white p-8 rounded-lg shadow-lg">
                  <div class="flex items-center mb-4">
                    <div class="flex text-yellow-400">
                      <span v-for="n in testimonial.rating" :key="n">⭐</span>
                    </div>
                  </div>
                  <p class="text-gray-700 mb-6 italic text-lg">"{{ testimonial.text }}"</p>
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="font-semibold text-gray-900">{{ testimonial.name }}</p>
                      <p class="text-sm text-gray-600">{{ testimonial.city }}</p>
                    </div>
                    <div class="text-right">
                      <p class="text-sm text-gray-600">{{ testimonial.cabin }}</p>
                      <p class="text-sm text-gray-500">{{ testimonial.date }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <button
            @click="previousTestimonial"
            class="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
            aria-label="Testimonio anterior"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button
            @click="nextTestimonial"
            class="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors"
            aria-label="Testimonio siguiente"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        
        <div class="flex justify-center space-x-2 mt-6">
          <button
            v-for="(testimonial, index) in testimonials"
            :key="index"
            @click="currentIndex = index"
            class="w-3 h-3 rounded-full transition-colors"
            :class="currentIndex === index ? 'bg-tierra-principal' : 'bg-gray-300'"
            :aria-label="`Ir a testimonio ${index + 1}`"
          ></button>
        </div>
        
        <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white p-6 rounded-lg shadow-md text-center">
            <div class="text-3xl font-bold text-verde-principal mb-2">4.9</div>
            <div class="text-yellow-400 mb-2">⭐⭐⭐⭐⭐</div>
            <p class="text-gray-600 font-semibold">Limpieza</p>
          </div>
          <div class="bg-white p-6 rounded-lg shadow-md text-center">
            <div class="text-3xl font-bold text-verde-principal mb-2">5.0</div>
            <div class="text-yellow-400 mb-2">⭐⭐⭐⭐⭐</div>
            <p class="text-gray-600 font-semibold">Comunicación</p>
          </div>
          <div class="bg-white p-6 rounded-lg shadow-md text-center">
            <div class="text-3xl font-bold text-verde-principal mb-2">4.8</div>
            <div class="text-yellow-400 mb-2">⭐⭐⭐⭐⭐</div>
            <p class="text-gray-600 font-semibold">Ubicación</p>
          </div>
        </div>
        
        <div class="mt-12 flex flex-wrap justify-center gap-6">
          <a href="#" class="flex items-center space-x-2 text-gray-700 hover:text-tierra-principal transition-colors">
            <span class="text-2xl">📖</span>
            <span class="font-semibold">Booking</span>
          </a>
          <a href="#" class="flex items-center space-x-2 text-gray-700 hover:text-tierra-principal transition-colors">
            <span class="text-2xl">🌐</span>
            <span class="font-semibold">TripAdvisor</span>
          </a>
          <a href="#" class="flex items-center space-x-2 text-gray-700 hover:text-tierra-principal transition-colors">
            <span class="text-2xl">🔍</span>
            <span class="font-semibold">Google</span>
          </a>
          <a href="#" class="flex items-center space-x-2 text-gray-700 hover:text-tierra-principal transition-colors">
            <span class="text-2xl">🏠</span>
            <span class="font-semibold">Airbnb</span>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const currentIndex = ref(0)

const testimonials = [
  {
    text: 'Una experiencia increíble. Las cabañas están perfectamente equipadas y la ubicación es espectacular. Definitivamente volveremos.',
    name: 'María González',
    city: 'Santiago, Chile',
    cabin: 'Cabaña del Bosque',
    date: 'Enero 2024',
    rating: 5
  },
  {
    text: 'Perfecto para familias. Nuestros hijos disfrutaron mucho de las actividades y los espacios comunes. Muy recomendable.',
    name: 'Carlos Rodríguez',
    city: 'Buenos Aires, Argentina',
    cabin: 'Cabaña del Valle',
    date: 'Diciembre 2023',
    rating: 5
  },
  {
    text: 'La cabaña más linda que hemos visto. El jacuzzi con vista a las estrellas fue mágico. Servicio impecable.',
    name: 'Ana Martínez',
    city: 'Madrid, España',
    cabin: 'Cabaña del Cielo',
    date: 'Febrero 2024',
    rating: 5
  },
  {
    text: 'Excelente para grupos grandes. El quincho y la terraza son perfectos para reuniones. Muy cómodo y espacioso.',
    name: 'Roberto Silva',
    city: 'São Paulo, Brasil',
    cabin: 'Cabaña del Mirador',
    date: 'Noviembre 2023',
    rating: 5
  },
  {
    text: 'La naturaleza aquí es impresionante. Despertar con esa vista y el silencio es algo que no se olvida.',
    name: 'Laura Fernández',
    city: 'Barcelona, España',
    cabin: 'Cabaña del Bosque',
    date: 'Enero 2024',
    rating: 5
  },
  {
    text: 'Pet friendly de verdad. Nuestro perro disfrutó tanto como nosotros. El personal es muy amable y atento.',
    name: 'Diego Pérez',
    city: 'Montevideo, Uruguay',
    cabin: 'Cabaña del Valle',
    date: 'Diciembre 2023',
    rating: 5
  }
]

const nextTestimonial = () => {
  currentIndex.value = (currentIndex.value + 1) % testimonials.length
}

const previousTestimonial = () => {
  currentIndex.value = currentIndex.value === 0 ? testimonials.length - 1 : currentIndex.value - 1
}

let autoPlayInterval = null

onMounted(() => {
  autoPlayInterval = setInterval(() => {
    nextTestimonial()
  }, 5000)
})

onUnmounted(() => {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
  }
})
</script>

<style scoped>
</style>

