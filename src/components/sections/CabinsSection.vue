<template>
  <section id="cabanas" class="py-20 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="section-title">
        Nuestras Cabañas
      </h2>
      <p class="section-subtitle">
        Espacios diseñados para tu comodidad, integrados con la naturaleza
      </p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <CabinCard 
          v-for="cabin in cabins" 
          :key="cabin.id"
          :cabin="cabin"
          @view-details="viewDetails"
          @reserve="reserveCabin"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import CabinCard from '../cabin/CabinCard.vue'

const router = useRouter()

const cabins = ref([
  {
    id: 'bosque',
    name: 'Cabaña del Bosque',
    capacity: '2 personas',
    surface: '35 m²',
    description: 'Perfecta para parejas. Vista panorámica al bosque y terraza privada con jacuzzi exterior.',
    features: [
      '1 dormitorio king',
      'Baño ducha escocesa',
      'Cocina americana',
      'Living con chimenea',
      'Terraza con jacuzzi',
      'TV Smart',
      'WiFi'
    ],
    price: 85000,
    available: true,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'valle',
    name: 'Cabaña del Valle',
    capacity: '4-6 personas',
    surface: '65 m²',
    description: 'Ideal para familias. Espaciosa, con dos dormitorios y amplio living-comedor. Jardín privado con parrilla.',
    features: [
      '2 dormitorios',
      '2 baños',
      'Cocina equipada',
      'Living-comedor con estufa a leña',
      'Terraza con parrilla',
      'TV Smart',
      'WiFi',
      'Juegos de mesa'
    ],
    extras: 'Cuna y silla de bebé (bajo solicitud)',
    price: 120000,
    available: true,
    images: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'mirador',
    name: 'Cabaña del Mirador',
    capacity: '8-10 personas',
    surface: '120 m²',
    description: 'Perfecta para grupos. Ubicada en el punto más alto, ofrece vistas espectaculares de 360°.',
    features: [
      '4 dormitorios',
      '3 baños',
      'Cocina industrial',
      'Gran living panorámico',
      'Terraza 40m² con quincho',
      'Fogón exterior'
    ],
    price: 200000,
    available: true,
    images: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: 'cielo',
    name: 'Cabaña del Cielo',
    capacity: '2 personas',
    surface: '45 m²',
    description: 'Nuestra cabaña más exclusiva. Diseño contemporáneo y jacuzzi privado con vista a las estrellas.',
    features: [
      '1 suite master',
      'Bañera de hidromasaje',
      'Cocina gourmet',
      'Chimenea doble vista',
      'Terraza con jacuzzi',
      'Telescopio',
      'Minibar incluido'
    ],
    extras: 'Desayuno gourmet, botella de espumante, late check-out',
    price: 150000,
    available: true,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=800&q=80'
    ]
  }
])

const viewDetails = (cabin) => {
  alert(`Detalles de ${cabin.name}`)
}

const reserveCabin = (cabin) => {
  router.push({
    path: '/reservas',
    query: { cabin: cabin.id }
  })
}
</script>

<style scoped>
</style>

