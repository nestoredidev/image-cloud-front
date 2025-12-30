<script setup lang="ts">
import type { ImageItem } from '@/shared/types/Images'

interface Props {
  image: ImageItem
  deleteImage?: (id: number) => Promise<void>
}

defineProps<Props>()
</script>

<template>
  <div
    class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
  >
    <div class="aspect-w-16 aspect-h-9 bg-gray-200">
      <img :src="image.imageUrl" :alt="image.name" class="w-full h-48 object-cover" />
    </div>
    <div class="p-4">
      <h3 class="text-sm font-medium text-gray-900 truncate">{{ image.name }}</h3>
      <p class="text-xs text-gray-500 mt-1">ID: {{ image.imagenId }}</p>
    </div>
    <button
      class="w-full bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 transition-colors"
      @click="deleteImage?.(image.id)"
    >
      Eliminar
    </button>
  </div>
</template>

<style scoped></style>
