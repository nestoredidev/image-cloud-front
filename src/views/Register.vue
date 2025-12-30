<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Register } from '@/service/registerservice'
import type { RegisterRequest } from '@/shared/types/Register'
import { toast } from 'vue-sonner'

const router = useRouter()

const form = ref<RegisterRequest>({
  username: '',
  password: '',
  email: '',
  rol: ['ADMIN'],
})

const loading = ref(false)

const handleSubmit = async () => {
  loading.value = true

  try {
    const response = await Register(form.value)

    if ('error' in response) {
      const errors = Array.isArray(response.error) ? response.error : [response.error]
      errors.forEach((error: string) => {
        toast.error(error)
      })
      return
    }

    toast.success(response.message || 'Registro exitoso')

    setTimeout(() => {
      router.push('/login')
    }, 1500)
  } catch (err) {
    if (err instanceof Error) {
      const errors = err.message.split(', ')
      errors.forEach((error) => {
        toast.error(error)
      })
    } else {
      toast.error('Error al registrar usuario')
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-purple-700 p-4"
  >
    <div class="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md">
      <h1 class="text-3xl font-bold text-gray-900 mb-2 text-center">Crear Cuenta</h1>
      <p class="text-gray-600 text-center mb-8">Completa el formulario para registrarte</p>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div class="space-y-2">
          <label for="email" class="block text-sm font-semibold text-gray-700"> Email </label>
          <input
            id="email"
            v-model="form.email"
            type="text"
            placeholder="correo@ejemplo.com"
            :disabled="loading"
            class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50 disabled:cursor-not-allowed"
          />
        </div>

        <div class="space-y-2">
          <label for="username" class="block text-sm font-semibold text-gray-700"> Usuario </label>
          <input
            id="username"
            v-model="form.username"
            type="text"
            placeholder="nombre_usuario"
            :disabled="loading"
            class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50 disabled:cursor-not-allowed"
          />
          <small class="block text-xs text-gray-600 leading-relaxed">
            3-30 caracteres, solo letras, números y guiones bajos
          </small>
        </div>

        <div class="space-y-2">
          <label for="password" class="block text-sm font-semibold text-gray-700">
            Contraseña
          </label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="••••••••"
            :disabled="loading"
            class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base transition-all focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-100 disabled:bg-gray-50 disabled:cursor-not-allowed"
          />
          <small class="block text-xs text-gray-600 leading-relaxed">
            Mínimo 8 caracteres: mayúsculas, minúsculas, números y caracteres especiales
          </small>
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none"
        >
          {{ loading ? 'Registrando...' : 'Registrarse' }}
        </button>

        <p class="text-center text-sm text-gray-600">
          ¿Ya tienes cuenta?
          <router-link to="/login" class="text-purple-500 font-semibold hover:underline">
            Inicia sesión
          </router-link>
        </p>
      </form>
    </div>
  </div>
</template>
