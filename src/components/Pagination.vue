<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  currentPage: number
  totalPages: number
  hasNext: boolean
  hasPrevious: boolean
}

interface Emits {
  (e: 'change', page: number): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const pageNumbers = computed(() => {
  const pages: number[] = []
  const maxVisible = 5
  let start = Math.max(1, props.currentPage - Math.floor(maxVisible / 2))
  let end = Math.min(props.totalPages, start + maxVisible - 1)

  if (end - start < maxVisible - 1) {
    start = Math.max(1, end - maxVisible + 1)
  }

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  return pages
})

const goToPage = (page: number) => {
  if (page >= 1 && page <= props.totalPages && page !== props.currentPage) {
    emit('change', page)
  }
}
</script>

<template>
  <div v-if="totalPages > 1" class="flex items-center justify-center gap-2 mt-8">
    <!-- Botón anterior -->
    <button
      type="button"
      :disabled="!hasPrevious"
      @click="goToPage(currentPage - 1)"
      class="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <!-- Primera página (solo si no está en pageNumbers) -->
    <button
      v-if="pageNumbers[0] > 1"
      type="button"
      @click="goToPage(1)"
      class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
    >
      1
    </button>

    <!-- Ellipsis inicial -->
    <span v-if="pageNumbers[0] > 2" class="px-2 text-gray-500">...</span>

    <!-- Páginas -->
    <button
      v-for="page in pageNumbers"
      :key="page"
      type="button"
      @click="goToPage(page)"
      :class="[
        'px-4 py-2 border rounded-lg transition-colors',
        page === currentPage
          ? 'bg-purple-600 text-white border-purple-600'
          : 'border-gray-300 hover:bg-gray-50'
      ]"
    >
      {{ page }}
    </button>

    <!-- Ellipsis final -->
    <span v-if="pageNumbers[pageNumbers.length - 1] < totalPages - 1" class="px-2 text-gray-500">
      ...
    </span>

    <!-- Última página (solo si no está en pageNumbers) -->
    <button
      v-if="pageNumbers[pageNumbers.length - 1] < totalPages"
      type="button"
      @click="goToPage(totalPages)"
      class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
    >
      {{ totalPages }}
    </button>

    <!-- Botón siguiente -->
    <button
      type="button"
      :disabled="!hasNext"
      @click="goToPage(currentPage + 1)"
      class="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </div>
</template>

<style scoped></style>