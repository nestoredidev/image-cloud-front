import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { computed, ref } from 'vue'
import type { LoginRequest } from '@/shared/types/Login'

export const useAuth = () => {
  const authStore = useAuthStore()
  const router = useRouter()
  const isLoading = ref(false)

  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const user = computed(() => authStore.user)

  const checkAuth = async () => {
    isLoading.value = true
    try {
      await authStore.initializeAuth()

      if (!authStore.isAuthenticated) {
        await router.push('/login')
        return false
      }

      // Solo verificar si el token está disponible en cookies
      // No hacer petición de verificación automáticamente
      const hasToken = authStore.isTokenAvailable()
      if (!hasToken) {
        await router.push('/login')
        return false
      }

      return true
    } finally {
      isLoading.value = false
    }
  }

  const logout = async () => {
    isLoading.value = true
    try {
      await authStore.logout()
      await router.push('/login')
    } finally {
      isLoading.value = false
    }
  }

  const login = async (credentials: LoginRequest) => {
    isLoading.value = true
    try {
      const result = await authStore.login(credentials)

      if (result.status && 'token' in result) {
        await router.push('/')
        return { success: true, data: result }
      } else {
        return { success: false, error: result.message || 'Error en el login' }
      }
    } catch (error) {
      console.error('Error en login:', error)
      return { success: false, error: 'Error de conexión' }
    } finally {
      isLoading.value = false
    }
  }

  // Función para hacer peticiones autenticadas que manejan automáticamente el refresh
  const makeAuthenticatedRequest = async <T>(requestFn: () => Promise<T>): Promise<T> => {
    return await authStore.handleAuthenticatedRequest(requestFn)
  }

  return {
    user,
    isAuthenticated,
    isLoading: computed(() => isLoading.value),
    logout,
    checkAuth,
    login,
    initializeAuth: authStore.initializeAuth,
    verifyTokenOnError: authStore.verifyTokenOnError,
    refreshToken: authStore.refreshAuthToken,
    makeAuthenticatedRequest,
  }
}
