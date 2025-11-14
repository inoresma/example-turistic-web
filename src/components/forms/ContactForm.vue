<template>
  <form @submit.prevent="submitForm" class="space-y-4">
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
      <input 
        type="text" 
        v-model="form.name"
        required
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
      />
    </div>
    
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
      <input 
        type="email" 
        v-model="form.email"
        required
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
      />
    </div>
    
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">Teléfono</label>
      <input 
        type="tel" 
        v-model="form.phone"
        required
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
      />
    </div>
    
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">Mensaje</label>
      <textarea 
        v-model="form.message"
        required
        rows="5"
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tierra-principal focus:border-transparent"
      ></textarea>
    </div>
    
    <button 
      type="submit"
      class="w-full px-6 py-3 bg-tierra-principal text-white rounded-lg font-semibold hover:bg-tierra-secundario transition-colors"
    >
      Enviar Consulta
    </button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  phone: '',
  message: ''
})

const emit = defineEmits(['submit'])

const submitForm = () => {
  emit('submit', form.value)
  alert('¡Gracias por tu consulta! Te responderemos pronto.')
  form.value = {
    name: '',
    email: '',
    phone: '',
    message: ''
  }
}
</script>

<style scoped>
</style>

