<template>
  <section class="relative h-screen flex items-center justify-center">
    <div 
      class="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style="background-image: url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');"
    >
      <div class="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
    </div>
    
    <div class="relative z-10 container mx-auto px-4 text-center text-white">
      <h1 class="text-5xl md:text-7xl font-bold mb-6 fade-in text-shadow-lg">
        Tu Refugio en la Naturaleza
      </h1>
      <p class="text-xl md:text-2xl mb-8 max-w-3xl mx-auto fade-in text-shadow">
        Cabañas de montaña en el corazón de la Patagonia. Desconecta, respira y vive experiencias únicas.
      </p>
      
      <div class="mb-12 fade-in">
        <QuickReservationWidget />
      </div>
      
      <div class="flex flex-wrap justify-center gap-4 mb-8 fade-in">
        <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center space-x-2">
          <span class="text-2xl">⭐</span>
          <span class="font-semibold">4.9/5</span>
          <span class="text-sm">Excelente (298 reseñas)</span>
        </div>
        <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
          <span class="font-semibold">🌿 Eco-friendly</span>
        </div>
        <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
          <span class="font-semibold">🐕 Pet Friendly</span>
        </div>
        <div class="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
          <span class="font-semibold">📶 WiFi Gratis</span>
        </div>
      </div>
    </div>
    
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
      <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
</template>

<script setup>
import QuickReservationWidget from '../forms/QuickReservationWidget.vue'
</script>

<style scoped>
</style>

