<script setup lang="ts">
import type { ImageItem } from '@/shared/types/Images'

interface Props {
  image: ImageItem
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
  </div>
</template>

<style scoped></style>