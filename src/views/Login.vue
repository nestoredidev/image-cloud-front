<script setup lang="ts">
import Title from '@/components/Title.vue'
import Input from '@/components/Input.vue'
import { ref } from 'vue'
import { loginRequest } from '@/shared/types/Login.ts'
import { toast } from 'vue-sonner'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

interface ValidationError {
  message: string
}

interface ZodError {
  issues: ValidationError[]
}

const username = ref('')
const password = ref('')
const isLoading = ref(false)
const router = useRouter()
const authStore = useAuthStore()

const handleLogin = async () => {
  try {
    const formData = loginRequest.parse({
      username: username.value,
      password: password.value,
    })

    isLoading.value = true
    const data = await authStore.login(formData)

    if (data.status && 'token' in data) {
      toast.success(data.message || 'Inicio de sesión exitoso')
      // Redirigir inmediatamente después del login exitoso
      await router.push('/')
    } else {
      const errorMessage = data.message || 'Credenciales incorrectas'
      toast.error(errorMessage)

      if ('details' in data && data.details) {
        console.error('Detalles del error:', data.details)
      }
    }
  } catch (error: unknown) {
    console.error('Error en login:', error)

    const zodError = error as ZodError
    if (zodError.issues) {
      const validationErrors = zodError.issues
        .map((issue: ValidationError) => issue.message)
        .join(', ')
      toast.error(`Errores de validación: ${validationErrors}`)
    } else {
      toast.error('Error al iniciar sesión. Verifica tu conexión e inténtalo de nuevo.')
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-purple-700 p-4"
  >
    <div class="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
      <h1 class="text-3xl font-bold text-gray-900 mb-2 text-center">Iniciar Sesión</h1>
      <p class="text-gray-600 text-center mb-8">Ingresa tus credenciales para continuar</p>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div class="space-y-2">
          <label for="username" class="block text-sm font-semibold text-gray-700"> Usuario </label>
          <input
            id="username"
            v-model="username"
            type="text"
            placeholder="Ingresa tu usuario"
            :disabled="isLoading"
            class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50 disabled:cursor-not-allowed"
          />
        </div>

        <div class="space-y-2">
          <label for="password" class="block text-sm font-semibold text-gray-700">
            Contraseña
          </label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Ingresa tu contraseña"
            :disabled="isLoading"
            class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50 disabled:cursor-not-allowed"
          />
        </div>

        <button
          type="submit"
          :disabled="isLoading"
          class="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
        >
          {{ isLoading ? 'Cargando...' : 'Iniciar Sesión' }}
        </button>

        <p class="text-center text-sm text-gray-600">
          ¿No tienes cuenta?
          <router-link to="/register" class="text-purple-500 font-semibold hover:underline">
            Regístrate
          </router-link>
        </p>
      </form>
    </div>
  </div>
</template>
