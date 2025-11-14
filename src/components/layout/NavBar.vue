<template>
  <header 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'"
  >
    <nav class="container mx-auto px-6 py-4">
      <div class="flex items-center justify-between">
        <router-link to="/" class="flex items-center space-x-3">
          <div class="text-xl font-bold tracking-tight" :class="isScrolled ? 'text-verde-principal' : 'text-white'">
            Cabañas del Bosque
          </div>
        </router-link>
        
        <div class="hidden lg:flex items-center space-x-8">
          <router-link 
            v-for="item in menuItems" 
            :key="item.path"
            :to="item.path"
            class="text-sm font-medium transition-colors duration-200"
            :class="isScrolled ? 'text-gray-700 hover:text-tierra-principal' : 'text-white/90 hover:text-white'"
          >
            {{ item.label }}
          </router-link>
        </div>
        
        <div class="hidden lg:flex items-center space-x-3">
          <a 
            href="tel:+56912345678"
            class="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-colors text-sm"
            :class="isScrolled ? 'text-gray-600 hover:bg-gray-100' : 'text-white/90 hover:bg-white/10'"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span class="font-medium">+56 9 1234 5678</span>
          </a>
          <select 
            v-model="language"
            class="px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-tierra-principal/20"
            :class="isScrolled ? 'bg-white border-gray-300 text-gray-700' : 'bg-white/20 border-white/30 text-white'"
          >
            <option value="es" :class="isScrolled ? 'text-gray-700' : ''">ES</option>
            <option value="en" :class="isScrolled ? 'text-gray-700' : ''">EN</option>
          </select>
          <router-link 
            to="/reservas"
            class="px-5 py-2 bg-tierra-principal text-white rounded-lg font-semibold text-sm hover:bg-tierra-secundario transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Reservar
          </router-link>
        </div>
        
        <button 
          @click="toggleMobileMenu"
          class="lg:hidden p-2 rounded-lg transition-colors"
          :class="isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'"
          aria-label="Toggle menu"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </nav>
    
    <div 
      v-if="mobileMenuOpen"
      class="lg:hidden fixed inset-0 bg-white z-40 pt-20"
    >
      <div class="container mx-auto px-6 py-8">
        <div class="flex flex-col space-y-1">
          <router-link 
            v-for="item in menuItems" 
            :key="item.path"
            :to="item.path"
            @click="closeMobileMenu"
            class="text-gray-700 text-base font-medium py-3 px-4 rounded-lg hover:bg-gray-50 hover:text-tierra-principal transition-colors"
          >
            {{ item.label }}
          </router-link>
          <div class="pt-4 mt-4 border-t space-y-2">
            <a href="tel:+56912345678" class="flex items-center space-x-3 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span class="font-medium">+56 9 1234 5678</span>
            </a>
            <a href="https://wa.me/56912345678" target="_blank" class="flex items-center space-x-3 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span class="font-medium">WhatsApp</span>
            </a>
            <select v-model="language" class="w-full mt-4 px-4 py-3 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-tierra-principal/20">
              <option value="es">ES</option>
              <option value="en">EN</option>
            </select>
            <router-link 
              to="/reservas"
              @click="closeMobileMenu"
              class="block mt-4 px-6 py-3 bg-tierra-principal text-white rounded-lg font-semibold text-center hover:bg-tierra-secundario transition-colors shadow-md"
            >
              Reservar Ahora
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const menuItems = [
  { path: '/', label: 'Inicio' },
  { path: '/cabanas', label: 'Cabañas' },
  { path: '/servicios', label: 'Servicios' },
  { path: '/galeria', label: 'Galería' },
  { path: '/experiencias', label: 'Experiencias' },
  { path: '/ubicacion', label: 'Ubicación' },
  { path: '/reservas', label: 'Reservas' },
  { path: '/contacto', label: 'Contacto' }
]

const isScrolled = ref(false)
const mobileMenuOpen = ref(false)
const language = ref('es')

const handleScroll = () => {
  isScrolled.value = window.scrollY > 100
}

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
</style>

