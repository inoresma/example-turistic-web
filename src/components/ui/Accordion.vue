<template>
  <div class="accordion">
    <div 
      v-for="(item, index) in items"
      :key="index"
      class="border-b border-gray-200"
    >
      <button
        @click="toggleItem(index)"
        class="w-full flex items-center justify-between py-4 text-left hover:bg-gray-50 transition-colors"
        :aria-expanded="openIndex === index"
        :aria-controls="`accordion-content-${index}`"
      >
        <span class="font-semibold text-lg">{{ item.title }}</span>
        <svg 
          class="w-5 h-5 transform transition-transform"
          :class="openIndex === index ? 'rotate-180' : ''"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div
        v-show="openIndex === index"
        :id="`accordion-content-${index}`"
        class="pb-4 text-gray-700"
        v-html="item.content"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  items: {
    type: Array,
    required: true
  }
})

const openIndex = ref(null)

const toggleItem = (index) => {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<style scoped>
</style>

