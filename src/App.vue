<script setup lang="ts">
import { onMounted } from 'vue'
import { Toaster } from 'vue-sonner'
import { useAuthStore } from '@/stores/auth'
import 'vue-sonner/style.css'

const authStore = useAuthStore()

onMounted(async () => {
  await authStore.initializeAuth()
})
</script>

<template>
  <Toaster rich-colors :expand="true" closeButton close-button-position="top-right" />
  <RouterView></RouterView>
</template>

<style scoped></style>
