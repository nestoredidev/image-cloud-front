import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { ref, computed } from 'vue'

export const useTokenManager = () => {
  const authStore = useAuthStore()
  const router = useRouter()
  const isRefreshing = ref(false)

  const ensureValidToken = async (): Promise<boolean> => {
    if (isRefreshing.value) {
      return false
    }

    if (!authStore.isAuthenticated) {
      await router.push('/login')
      return false
    }

    const hasToken = authStore.isTokenAvailable()
    if (!hasToken) {
      await router.push('/login')
      return false
    }

    return true
  }

  const makeAuthenticatedRequest = async (url: string, options: RequestInit = {}) => {
    return await authStore.handleAuthenticatedRequest(async () => {
      const headers = {
        'Content-Type': 'application/json',
        ...options.headers,
        Authorization: `Bearer ${authStore.token}`,
      }

      const response = await fetch(url, {
        ...options,
        headers,
      })

      if (response.status === 400) {
        const errorData = await response.json()
        throw {
          status: 400,
          details: errorData.details || ['Token expired'],
          message: errorData.message,
        }
      }

      return response
    })
  }

  return {
    ensureValidToken,
    makeAuthenticatedRequest,
    isRefreshing: computed(() => isRefreshing.value || authStore.isRefreshing),
  }
}
