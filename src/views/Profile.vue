<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.ts'
import { useTokenVerification } from '@/composables/useTokenVerification.ts'
import { onMounted, ref } from 'vue'
import { getProfile } from '@/service/profileservice.ts'
import type { Profile } from '@/shared/types/Users.ts'

const router = useRouter()
const authStore = useAuthStore()
const { startVerification } = useTokenVerification()

const profileData = ref<Profile | null>(null)
const loading = ref(true)
const error = ref<string | null>(null)

onMounted(async () => {
  await authStore.initializeAuth()

  if (!authStore.isAuthenticated) {
    await router.push('/login')
  } else {
    startVerification(true)
    await loadProfile()
  }
})

const loadProfile = async () => {
  try {
    loading.value = true
    error.value = null
    profileData.value = await getProfile()
  } catch (err) {
    error.value = 'Error al cargar el perfil. Por favor, intenta de nuevo.'
    console.error('Error cargando perfil:', err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-blue-50 py-12 px-4"
  >
    <!-- Loading State -->
    <div v-if="loading" class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
      <div class="flex flex-col items-center justify-center space-y-4">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
        <p class="text-gray-600">Cargando perfil...</p>
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
      <div class="text-center">
        <div
          class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4"
        >
          <svg class="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </div>
        <p class="text-red-600 mb-4">{{ error }}</p>
        <button
          @click="loadProfile"
          class="px-4 py-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
        >
          Reintentar
        </button>
      </div>
    </div>

    <!-- Profile Data -->
    <div
      v-else-if="profileData?.data?.[0]"
      class="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md"
    >
      <div class="flex flex-col items-center mb-6">
        <div
          class="w-24 h-24 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center mb-4 shadow-lg"
        >
          <span class="text-white text-3xl font-bold">{{
            profileData.data[0].username.charAt(0).toUpperCase()
          }}</span>
        </div>
        <h2 class="text-3xl font-bold text-gray-800">Perfil de Usuario</h2>
      </div>

      <div class="space-y-6">
        <div class="border-l-4 border-teal-500 pl-4 py-2 bg-gray-50 rounded-r-lg">
          <label class="block text-sm font-medium text-gray-500 mb-1">Nombre de Usuario</label>
          <p class="text-lg font-semibold text-gray-900">{{ profileData.data[0].username }}</p>
        </div>

        <div class="border-l-4 border-blue-500 pl-4 py-2 bg-gray-50 rounded-r-lg">
          <label class="block text-sm font-medium text-gray-500 mb-1">Correo Electrónico</label>
          <p class="text-lg font-semibold text-gray-900">{{ profileData.data[0].email }}</p>
        </div>

        <div class="border-l-4 border-purple-500 pl-4 py-2 bg-gray-50 rounded-r-lg">
          <label class="block text-sm font-medium text-gray-500 mb-1">ID de Usuario</label>
          <p class="text-lg font-semibold text-gray-900 break-all">{{ profileData.data[0].id }}</p>
        </div>

        <div class="border-l-4 border-orange-500 pl-4 py-2 bg-gray-50 rounded-r-lg">
          <label class="block text-sm font-medium text-gray-500 mb-2">Roles</label>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="(role, index) in profileData.data[0].rol"
              :key="index"
              class="px-3 py-1 bg-gradient-to-r from-teal-500 to-blue-500 text-white text-sm font-medium rounded-full shadow-sm"
            >
              {{ role }}
            </span>
          </div>
        </div>
      </div>

      <div class="mt-8 flex gap-3">
        <button
          @click="router.push('/')"
          class="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
        >
          Volver
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
