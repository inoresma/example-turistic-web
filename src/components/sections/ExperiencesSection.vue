<template>
  <section id="experiencias" class="py-20 bg-beige-claro">
    <div class="container mx-auto px-4">
      <h2 class="section-title">
        Experiencias Inolvidables
      </h2>
      <p class="section-subtitle">
        Más que un alojamiento, una aventura completa
      </p>
      
      <div class="max-w-6xl mx-auto">
        <div class="flex flex-wrap justify-center gap-2 mb-8">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            class="px-6 py-2 rounded-lg font-semibold transition-colors"
            :class="activeTab === tab.id 
              ? 'bg-tierra-principal text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'"
          >
            {{ tab.name }}
          </button>
        </div>
        
        <div v-if="activeTab === 'propiedad'" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            v-for="activity in propertyActivities"
            :key="activity.id"
            class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <div class="text-4xl mb-4">{{ activity.icon }}</div>
            <h3 class="text-xl font-semibold text-verde-principal mb-2">{{ activity.name }}</h3>
            <p class="text-gray-600 mb-4">{{ activity.description }}</p>
            <ul class="space-y-2 text-sm text-gray-600">
              <li v-for="detail in activity.details" :key="detail">• {{ detail }}</li>
            </ul>
          </div>
        </div>
        
        <div v-if="activeTab === 'cercanas'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="activity in nearbyActivities"
            :key="activity.id"
            class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
          >
            <div class="text-4xl mb-4">{{ activity.icon }}</div>
            <h3 class="text-lg font-semibold text-verde-principal mb-2">{{ activity.name }}</h3>
            <p class="text-sm text-gray-600">{{ activity.distance }}</p>
          </div>
        </div>
        
        <div v-if="activeTab === 'paquetes'" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            v-for="packageItem in packages"
            :key="packageItem.id"
            class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <h3 class="text-xl font-semibold text-verde-principal mb-2">{{ packageItem.name }}</h3>
            <p class="text-gray-600 mb-4">{{ packageItem.description }}</p>
            <ul class="space-y-2 text-sm text-gray-600 mb-4">
              <li v-for="item in packageItem.includes" :key="item">✓ {{ item }}</li>
            </ul>
            <div class="text-2xl font-bold text-tierra-principal mb-4">
              {{ formatPrice(packageItem.price) }}
            </div>
            <button class="w-full px-4 py-2 bg-tierra-principal text-white rounded-lg font-semibold hover:bg-tierra-secundario transition-colors">
              Reservar Paquete
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { formatPrice } from '../../utils/formatPrice'

const activeTab = ref('propiedad')

const tabs = [
  { id: 'propiedad', name: 'En la Propiedad' },
  { id: 'cercanas', name: 'Cercanas' },
  { id: 'paquetes', name: 'Paquetes' }
]

const propertyActivities = [
  {
    id: 'hiking',
    icon: '🥾',
    name: 'Senderismo',
    description: '3 senderos para todos los niveles',
    details: [
      'Sendero Fácil: 2km, 45 min',
      'Sendero Moderado: 5km, 2 horas',
      'Sendero Difícil: 8km, 4 horas'
    ]
  },
  {
    id: 'birdwatching',
    icon: '🦅',
    name: 'Avistamiento de aves',
    description: 'Observa más de 50 especies de aves nativas'
  },
  {
    id: 'yoga',
    icon: '🧘‍♀️',
    name: 'Yoga al amanecer',
    description: 'Sesiones matutinas en contacto con la naturaleza'
  }
]

const nearbyActivities = [
  { id: 'cycling', icon: '🚴', name: 'Ciclismo de montaña', distance: '10km' },
  { id: 'kayak', icon: '🛶', name: 'Kayak en lago', distance: '12km' },
  { id: 'village', icon: '🏛️', name: 'Pueblo Artesanal', distance: '8km' },
  { id: 'food', icon: '🍽️', name: 'Gastronomía Local', distance: '5km' }
]

const packages = [
  {
    id: 'romantico',
    name: 'Paquete Romántico',
    description: 'Perfecto para parejas',
    includes: [
      '2 noches en Cabaña del Bosque',
      'Desayuno gourmet incluido',
      'Botella de espumante',
      'Masaje en pareja',
      'Cena romántica'
    ],
    price: 250000
  },
  {
    id: 'aventura',
    name: 'Paquete Aventura',
    description: 'Para los más intrépidos',
    includes: [
      '3 noches en cualquier cabaña',
      'Trekking guiado',
      'Cabalgata',
      'Kayak en lago',
      'Equipamiento incluido'
    ],
    price: 350000
  },
  {
    id: 'familia',
    name: 'Paquete Familia',
    description: 'Diversión para todos',
    includes: [
      '2 noches en Cabaña del Valle',
      'Actividades para niños',
      'Juegos de mesa',
      'Parrilla familiar',
      'Desayuno continental'
    ],
    price: 280000
  }
]
</script>

<style scoped>
</style>

