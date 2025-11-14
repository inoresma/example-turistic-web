<template>
  <section class="py-20 bg-white">
    <div class="container mx-auto px-4">
      <h2 class="section-title mb-12">
        Políticas de la Propiedad
      </h2>
      
      <div class="max-w-4xl mx-auto">
        <Accordion :items="policyItems" />
      </div>
    </div>
  </section>
</template>

<script setup>
import Accordion from '../ui/Accordion.vue'

const policyItems = [
  {
    title: 'Check-in / Check-out',
    content: `
      <div class="space-y-3">
        <p><strong>Check-in:</strong> 15:00 - 20:00 hrs</p>
        <p><strong>Check-out:</strong> 11:00 hrs</p>
        <p><strong>Late check-out / Early check-in:</strong> Sujeto a disponibilidad y cargo adicional.</p>
      </div>
    `
  },
  {
    title: 'Política de Cancelación',
    content: `
      <div class="space-y-4">
        <div>
          <p class="font-semibold mb-2">Temporada Regular:</p>
          <ul class="list-disc list-inside space-y-1 text-gray-700">
            <li>Cancelación gratuita hasta 7 días antes</li>
            <li>50% reembolso 3-7 días antes</li>
            <li>Sin reembolso menos de 3 días antes</li>
          </ul>
        </div>
        <div>
          <p class="font-semibold mb-2">Temporada Alta (Dic-Feb):</p>
          <ul class="list-disc list-inside space-y-1 text-gray-700">
            <li>Gratuita hasta 14 días antes</li>
            <li>50% reembolso 7-14 días antes</li>
            <li>Sin reembolso menos de 7 días antes</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    title: 'Formas de Pago',
    content: `
      <div class="space-y-3">
        <p>Aceptamos las siguientes formas de pago:</p>
        <ul class="list-disc list-inside space-y-1 text-gray-700">
          <li>Transferencia bancaria (5% descuento)</li>
          <li>Tarjetas de crédito/débito</li>
          <li>PayPal</li>
          <li>Webpay</li>
        </ul>
        <div class="mt-4 p-4 bg-beige-claro rounded-lg">
          <p class="font-semibold mb-2">Requisitos de Reserva:</p>
          <p>50% de abono para confirmar la reserva.</p>
          <p>50% restante se paga al momento del check-in.</p>
        </div>
      </div>
    `
  },
  {
    title: 'Normas de la Propiedad',
    content: `
      <div class="space-y-3">
        <p><strong>🚭 No fumar</strong> dentro de las cabañas.</p>
        <p><strong>🎉 No se permiten fiestas</strong> ni eventos no autorizados.</p>
        <p><strong>🔇 Horario de silencio:</strong> 22:00 a 08:00 hrs (respetar el descanso).</p>
        <p><strong>🐾 Mascotas:</strong> Bienvenidas (Pet Friendly), pero deben permanecer con correa en áreas comunes y no subir a las camas.</p>
        <p><strong>👥 Visitas:</strong> No se permiten visitas no registradas en las cabañas.</p>
        <p><strong>🔥 Fuego:</strong> Prohibido hacer fuego fuera de las áreas designadas (parrillas, fogón central).</p>
      </div>
    `
  },
  {
    title: 'Sostenibilidad',
    content: `
      <div class="space-y-3">
        <p>Fomentamos el reciclaje y el uso responsable del agua y la energía.</p>
        <p>Solicitamos a los huéspedes no dejar basura en los senderos.</p>
        <p>Contamos con sistemas de energía renovable y prácticas eco-friendly en toda la propiedad.</p>
      </div>
    `
  }
]
</script>

<style scoped>
</style>

