<template>
  <section id="reservas" class="py-20 bg-beige-claro">
    <div class="container mx-auto px-4">
      <h2 class="section-title mb-12">
        Reserva Tu Estadía o Contáctanos
      </h2>
      
      <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="bg-white rounded-lg shadow-lg p-8">
          <div class="flex border-b mb-6">
            <button
              @click="activeTab = 'consulta'"
              class="flex-1 px-4 py-2 font-semibold transition-colors"
              :class="activeTab === 'consulta' 
                ? 'border-b-2 border-tierra-principal text-tierra-principal' 
                : 'text-gray-600 hover:text-tierra-principal'"
            >
              Consulta Rápida
            </button>
            <button
              @click="activeTab = 'reserva'"
              class="flex-1 px-4 py-2 font-semibold transition-colors"
              :class="activeTab === 'reserva' 
                ? 'border-b-2 border-tierra-principal text-tierra-principal' 
                : 'text-gray-600 hover:text-tierra-principal'"
            >
              Pre-Reserva Online
            </button>
          </div>
          
          <ContactForm v-if="activeTab === 'consulta'" @submit="handleContactSubmit" />
          <PreReservationForm v-else />
        </div>
        
        <div class="space-y-6">
          <div class="bg-white rounded-lg shadow-lg p-6">
            <h3 class="text-xl font-semibold text-verde-principal mb-4">Información de Contacto</h3>
            
            <div class="space-y-4">
              <a 
                href="https://wa.me/56912345678" 
                target="_blank"
                class="flex items-center space-x-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
              >
                <span class="text-2xl">💬</span>
                <div>
                  <p class="font-semibold text-gray-900">WhatsApp</p>
                  <p class="text-sm text-gray-600">+56 9 1234 5678</p>
                </div>
              </a>
              
              <a 
                href="tel:+56912345678"
                class="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <span class="text-2xl">📞</span>
                <div>
                  <p class="font-semibold text-gray-900">Teléfono</p>
                  <p class="text-sm text-gray-600">+56 9 1234 5678</p>
                </div>
              </a>
              
              <a 
                href="mailto:info@cabanasdelbosque.cl"
                class="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
              >
                <span class="text-2xl">✉️</span>
                <div>
                  <p class="font-semibold text-gray-900">Email</p>
                  <p class="text-sm text-gray-600">info@cabanasdelbosque.cl</p>
                </div>
              </a>
              
              <div class="p-4 bg-beige-claro rounded-lg">
                <p class="font-semibold text-gray-900 mb-2">📍 Dirección</p>
                <a 
                  href="https://maps.google.com/?q=Patagonia+Chile"
                  target="_blank"
                  class="text-sm text-tierra-principal hover:underline"
                >
                  Patagonia, Chile
                </a>
              </div>
              
              <div class="p-4 bg-beige-claro rounded-lg">
                <p class="font-semibold text-gray-900 mb-2">🕐 Horario de Atención</p>
                <p class="text-sm text-gray-600">Lunes a Domingo, 09:00 - 20:00 hrs</p>
              </div>
            </div>
          </div>
          
          <div class="bg-white rounded-lg shadow-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d-72.5!3d-41.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDMwJzAwLjAiUyA3MsKwMzAnMDAuMCJX!5e0!3m2!1ses!2scl!4v1234567890"
              width="100%"
              height="300"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import ContactForm from '../forms/ContactForm.vue'
import PreReservationForm from '../forms/PreReservationForm.vue'

const activeTab = ref('consulta')

const handleContactSubmit = (data) => {
  console.log('Contact form submitted:', data)
}
</script>

<style scoped>
</style>

