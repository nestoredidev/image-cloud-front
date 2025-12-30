<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useTokenVerification } from '@/composables/useTokenVerification'

const authStore = useAuthStore()
const { startVerification, stopVerification } = useTokenVerification()

onMounted(() => {
  if (authStore.isAuthenticated && !authStore.justLoggedIn) {
    // Solo iniciar verificación si no acaba de hacer login
    startVerification(true)
  }
})

// Observar cuando se autentica después del login
watch(
  () => authStore.justLoggedIn,
  (newValue) => {
    if (newValue) {
      // Acaba de hacer login, iniciar verificación con delay
      startVerification(false)
    }
  },
)

// Detener verificación al cerrar sesión
watch(
  () => authStore.isAuthenticated,
  (newValue) => {
    if (!newValue) {
      stopVerification()
    }
  },
)
</script>

<template>
  <slot />
</template>
