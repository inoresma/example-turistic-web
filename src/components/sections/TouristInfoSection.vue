<template>
  <section id="ubicacion" class="py-20 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="section-title">
        Descubre la Patagonia
      </h2>
      <p class="section-subtitle">
        Tu base perfecta para explorar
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
              : 'bg-beige-claro text-gray-700 hover:bg-beige-oscuro'"
          >
            {{ tab.name }}
          </button>
        </div>
        
        <div v-if="activeTab === 'region'" class="bg-beige-claro rounded-lg p-8 mb-8">
          <h3 class="text-2xl font-semibold text-verde-principal mb-4">Sobre la Región</h3>
          <p class="text-gray-700 mb-4">
            La Patagonia es una de las regiones más espectaculares del mundo, caracterizada por sus paisajes vírgenes, 
            glaciares milenarios y una biodiversidad única. Nuestras cabañas están ubicadas en el corazón de este paraíso natural.
          </p>
          <p class="text-gray-700 mb-4">
            <strong>Clima:</strong> Templado frío con influencia oceánica. Las temperaturas varían según la estación, 
            siendo el verano (diciembre-febrero) la época más cálida y el invierno (junio-agosto) la más fría.
          </p>
          <p class="text-gray-700">
            <strong>Mejor época para visitar:</strong> Primavera (septiembre-noviembre) y verano (diciembre-febrero) 
            ofrecen las mejores condiciones para actividades al aire libre.
          </p>
        </div>
        
        <div v-if="activeTab === 'atractivos'" class="mb-8">
          <div class="flex flex-wrap justify-center gap-2 mb-6">
            <button
              v-for="time in timeFilters"
              :key="time.id"
              @click="activeTimeFilter = time.id"
              class="px-4 py-2 rounded-lg font-semibold text-sm transition-colors"
              :class="activeTimeFilter === time.id 
                ? 'bg-tierra-principal text-white' 
                : 'bg-beige-claro text-gray-700 hover:bg-beige-oscuro'"
            >
              {{ time.name }}
            </button>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div 
              v-for="attraction in filteredAttractions"
              :key="attraction.id"
              class="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <h4 class="font-semibold text-verde-principal mb-2">{{ attraction.name }}</h4>
              <p class="text-sm text-gray-600 mb-2">{{ attraction.description }}</p>
              <p class="text-xs text-tierra-principal font-semibold">{{ attraction.distance }}</p>
            </div>
          </div>
        </div>
        
        <div v-if="activeTab === 'mapa'" class="mb-8">
          <div class="bg-gray-200 rounded-lg overflow-hidden" style="height: 500px;">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d-72.5!3d-41.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDMwJzAwLjAiUyA3MsKwMzAnMDAuMCJX!5e0!3m2!1ses!2scl!4v1234567890"
              width="100%"
              height="100%"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
        
        <div v-if="activeTab === 'clima'" class="mb-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div 
              v-for="season in seasons"
              :key="season.id"
              class="bg-beige-claro p-6 rounded-lg"
            >
              <h4 class="text-xl font-semibold text-verde-principal mb-4">{{ season.name }}</h4>
              <p class="text-gray-700 mb-4">{{ season.description }}</p>
              <h5 class="font-semibold mb-2">Qué empacar:</h5>
              <ul class="space-y-1 text-sm text-gray-600">
                <li v-for="item in season.items" :key="item">• {{ item }}</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div v-if="activeTab === 'practica'" class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 class="text-2xl font-semibold text-verde-principal mb-4">Cómo Llegar</h3>
            <div class="space-y-4">
              <div class="bg-beige-claro p-4 rounded-lg">
                <h4 class="font-semibold mb-2">✈️ Avión</h4>
                <p class="text-sm text-gray-700">Aeropuerto más cercano a 45km. Ofrecemos servicio de transfer.</p>
              </div>
              <div class="bg-beige-claro p-4 rounded-lg">
                <h4 class="font-semibold mb-2">🚌 Bus</h4>
                <p class="text-sm text-gray-700">Terminal de buses a 2km. Múltiples conexiones diarias.</p>
              </div>
              <div class="bg-beige-claro p-4 rounded-lg">
                <h4 class="font-semibold mb-2">🚗 Auto</h4>
                <p class="text-sm text-gray-700">Ruta principal a 1km. Estacionamiento gratuito disponible.</p>
              </div>
            </div>
          </div>
          
          <div>
            <h3 class="text-2xl font-semibold text-verde-principal mb-4">Servicios Cercanos</h3>
            <div class="space-y-4">
              <div class="bg-beige-claro p-4 rounded-lg">
                <h4 class="font-semibold mb-2">🏥 Hospital</h4>
                <p class="text-sm text-gray-700">15km - Hospital Regional</p>
              </div>
              <div class="bg-beige-claro p-4 rounded-lg">
                <h4 class="font-semibold mb-2">💊 Farmacia</h4>
                <p class="text-sm text-gray-700">2km - Farmacia local</p>
              </div>
              <div class="bg-beige-claro p-4 rounded-lg">
                <h4 class="font-semibold mb-2">🛒 Supermercado</h4>
                <p class="text-sm text-gray-700">3km - Supermercado completo</p>
              </div>
              <div class="bg-beige-claro p-4 rounded-lg">
                <h4 class="font-semibold mb-2">⛽ Bencinera</h4>
                <p class="text-sm text-gray-700">5km - Estación de servicio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('region')
const activeTimeFilter = ref('all')

const tabs = [
  { id: 'region', name: 'Sobre la Región' },
  { id: 'atractivos', name: 'Atractivos' },
  { id: 'mapa', name: 'Mapa' },
  { id: 'clima', name: 'Clima y Qué Empacar' },
  { id: 'practica', name: 'Información Práctica' }
]

const timeFilters = [
  { id: 'all', name: 'Todos' },
  { id: 'less30', name: '< 30 min' },
  { id: '30-60', name: '30-60 min' }
]

const attractions = [
  { id: 1, name: 'Cascada', description: 'Hermosa cascada natural', distance: '< 30 min', timeFilter: 'less30' },
  { id: 2, name: 'Mirador', description: 'Vista panorámica 360°', distance: '< 30 min', timeFilter: 'less30' },
  { id: 3, name: 'Pueblo Artesanal', description: 'Artesanías locales', distance: '< 30 min', timeFilter: 'less30' },
  { id: 4, name: 'Termas', description: 'Aguas termales naturales', distance: '< 30 min', timeFilter: 'less30' },
  { id: 5, name: 'Parque Nacional', description: 'Reserva natural protegida', distance: '30-60 min', timeFilter: '30-60' },
  { id: 6, name: 'Volcán', description: 'Volcán activo con senderos', distance: '30-60 min', timeFilter: '30-60' },
  { id: 7, name: 'Lago', description: 'Lago cristalino para actividades acuáticas', distance: '30-60 min', timeFilter: '30-60' }
]

const filteredAttractions = computed(() => {
  if (activeTimeFilter.value === 'all') {
    return attractions
  }
  return attractions.filter(a => a.timeFilter === activeTimeFilter.value)
})

const seasons = [
  {
    id: 'primavera',
    name: 'Primavera',
    description: 'Temperaturas suaves, días más largos',
    items: ['Ropa de abrigo ligera', 'Chaqueta impermeable', 'Calzado cómodo', 'Gorra y gafas de sol']
  },
  {
    id: 'verano',
    name: 'Verano',
    description: 'Época más cálida, ideal para actividades',
    items: ['Ropa ligera', 'Protector solar', 'Gorra', 'Traje de baño', 'Repelente de insectos']
  },
  {
    id: 'otono',
    name: 'Otoño',
    description: 'Colores espectaculares, temperaturas variables',
    items: ['Ropa en capas', 'Chaqueta', 'Botas', 'Bufanda']
  },
  {
    id: 'invierno',
    name: 'Invierno',
    description: 'Frío intenso, posibilidad de nieve',
    items: ['Ropa térmica', 'Abrigo grueso', 'Guantes y gorro', 'Botas de nieve', 'Bufanda']
  }
]
</script>

<style scoped>
</style>

