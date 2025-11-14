<template>
  <section id="servicios" class="py-20 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="section-title">
        Servicios y Comodidades
      </h2>
      
      <div class="max-w-6xl mx-auto">
        <div class="mb-12">
          <h3 class="text-2xl font-semibold text-center mb-8">Servicios Incluidos</h3>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div 
              v-for="service in includedServices" 
              :key="service.name"
              class="flex flex-col items-center p-4 bg-beige-claro rounded-lg hover:shadow-md transition-shadow"
            >
              <div class="text-3xl mb-2">{{ service.icon }}</div>
              <span class="text-sm font-medium text-center">{{ service.name }}</span>
            </div>
          </div>
        </div>
        
        <div class="mb-12">
          <h3 class="text-2xl font-semibold text-center mb-8">Servicios Adicionales</h3>
          <div class="bg-beige-claro rounded-lg p-6">
            <div class="flex flex-wrap justify-center gap-2 mb-6">
              <button
                v-for="category in serviceCategories"
                :key="category.id"
                @click="activeTab = category.id"
                class="px-6 py-2 rounded-lg font-semibold transition-colors"
                :class="activeTab === category.id 
                  ? 'bg-tierra-principal text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-100'"
              >
                {{ category.name }}
              </button>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div 
                v-for="service in getActiveCategoryServices()"
                :key="service.id"
                class="bg-white p-4 rounded-lg shadow-sm"
              >
                <h4 class="font-semibold text-lg mb-2">{{ service.name }}</h4>
                <p class="text-gray-600 text-sm mb-2">{{ service.description }}</p>
                <p class="text-tierra-principal font-bold">{{ formatPrice(service.price) }}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h3 class="text-2xl font-semibold text-center mb-8">Instalaciones Comunes</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-6">
            <button
              v-for="facility in facilities" 
              :key="facility.name"
              @click="selectedFacility = selectedFacility === facility.name ? null : facility.name"
              class="flex flex-col items-center p-4 rounded-lg text-center transition-all duration-200"
              :class="selectedFacility === facility.name 
                ? 'bg-tierra-principal text-white shadow-lg transform scale-105' 
                : 'bg-beige-oscuro hover:bg-beige-claro'"
            >
              <div class="text-2xl mb-2">{{ facility.icon }}</div>
              <span class="text-xs font-medium">{{ facility.name }}</span>
            </button>
          </div>
          
          <div v-if="selectedFacility" class="mt-6">
            <div class="bg-white rounded-lg shadow-lg p-6">
              <h4 class="text-xl font-semibold text-verde-principal mb-4 text-center">
                {{ getFacilityData(selectedFacility).name }}
              </h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img 
                  v-for="(img, index) in getFacilityData(selectedFacility).images"
                  :key="index"
                  :src="img"
                  :alt="`${selectedFacility} imagen ${index + 1}`"
                  class="w-full h-64 object-cover rounded-lg shadow-md"
                />
              </div>
              <p class="mt-4 text-gray-600 text-center">
                {{ getFacilityData(selectedFacility).description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { formatPrice } from '../../utils/formatPrice'

const activeTab = ref('gastronomia')

const includedServices = [
  { name: 'WiFi alta velocidad', icon: '📶' },
  { name: 'Estacionamiento', icon: '🅿️' },
  { name: 'Calefacción', icon: '🔥' },
  { name: 'Ropa de cama', icon: '🛏️' },
  { name: 'Cocina equipada', icon: '🍳' },
  { name: 'Parrilla', icon: '🔥' }
]

const serviceCategories = [
  { id: 'gastronomia', name: 'Gastronomía' },
  { id: 'experiencias', name: 'Experiencias' },
  { id: 'bienestar', name: 'Bienestar' },
  { id: 'transporte', name: 'Transporte' }
]

const additionalServices = {
  gastronomia: [
    { id: 'breakfast', name: 'Desayuno continental', description: 'Desayuno completo con productos locales', price: 15000 },
    { id: 'dinner', name: 'Cena parrillera', description: 'Parrilla completa para toda la familia', price: 25000 },
    { id: 'basket', name: 'Canasta productos locales', description: 'Selección de productos artesanales de la zona', price: 20000 }
  ],
  experiencias: [
    { id: 'horseback', name: 'Cabalgatas guiadas', description: 'Recorrido de 2 horas por senderos naturales', price: 35000 },
    { id: 'trekking', name: 'Trekking guiado', description: 'Excursión con guía local experto', price: 30000 },
    { id: 'yoga', name: 'Clases de yoga', description: 'Sesión de yoga al amanecer', price: 20000 }
  ],
  bienestar: [
    { id: 'massage', name: 'Masajes en cabaña', description: 'Masaje relajante en la privacidad de tu cabaña', price: 40000 },
    { id: 'spa', name: 'Spa móvil', description: 'Servicio completo de spa a domicilio', price: 50000 }
  ],
  transporte: [
    { id: 'transfer', name: 'Transfer aeropuerto', description: 'Traslado desde/hacia el aeropuerto', price: 45000 }
  ]
}

const selectedFacility = ref(null)

const facilities = [
  {
    name: 'Recepción',
    icon: '🏢',
    description: 'Nuestra recepción está abierta todos los días para atenderte y ayudarte con cualquier consulta.',
    images: [
      'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Quincho comunitario',
    icon: '🍖',
    description: 'Espacio compartido perfecto para reuniones y parrilladas con amigos y familia.',
    images: [
      'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Fogón central',
    icon: '🔥',
    description: 'Área de fogón central donde puedes disfrutar de noches alrededor del fuego bajo las estrellas.',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dbe4eb0f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Senderos privados',
    icon: '🥾',
    description: 'Red de senderos privados que recorren nuestra propiedad, perfectos para caminatas y observación de naturaleza.',
    images: [
      'https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Miradores',
    icon: '👁️',
    description: 'Miradores estratégicamente ubicados con vistas panorámicas de las montañas y valles.',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Juegos infantiles',
    icon: '🎮',
    description: 'Área de juegos segura para que los más pequeños disfruten mientras los adultos descansan.',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    name: 'Huerto orgánico',
    icon: '🌱',
    description: 'Huerto orgánico donde cultivamos productos frescos que puedes disfrutar durante tu estadía.',
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dbe4eb0f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    ]
  }
]

const getActiveCategoryServices = () => {
  return additionalServices[activeTab.value] || []
}

const getFacilityData = (facilityName) => {
  return facilities.find(f => f.name === facilityName) || facilities[0]
}
</script>

<style scoped>
</style>

