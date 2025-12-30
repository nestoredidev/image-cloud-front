<script setup lang="ts">
import type { ImageItem } from '@/shared/types/Images'
import ImageCard from './ImageCard.vue'

interface Props {
  images: ImageItem[]
  loading?: boolean
  deleteImage?: (id: number) => Promise<void>
}

defineProps<Props>()
</script>

<template>
  <div v-if="loading" class="flex justify-center items-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>

  <div
    v-else-if="images.length > 0"
    class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
  >
    <ImageCard v-for="image in images" :key="image.id" :image="image" :delete-image="deleteImage" />
  </div>

  <div v-else class="text-center py-12">
    <svg
      class="mx-auto h-12 w-12 text-gray-400"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
    <h3 class="mt-2 text-sm font-medium text-gray-900">No hay imágenes</h3>
    <p class="mt-1 text-sm text-gray-500">Comienza subiendo tu primera imagen.</p>
    <slot name="empty-action" />
  </div>
</template>

<style scoped></style>
