
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { ref, onUnmounted } from 'vue'

const VERIFICATION_INTERVAL = 5 * 60 * 1000
const INITIAL_DELAY = 10 * 60 * 1000

export const useTokenVerification = () => {
  const authStore = useAuthStore()
  const router = useRouter()
  const intervalId = ref<number | null>(null)
  const initialTimeoutId = ref<number | null>(null)

  const verifyAndRefreshToken = async () => {
    if (authStore.justLoggedIn || !authStore.isAuthenticated || !authStore.token) return

    try {
      const isValid = await authStore.verifyTokenOnError()
      if (!isValid) {
        const refreshed = await authStore.refreshAuthToken()
        if (!refreshed) {
          await authStore.logout()
          await router.push('/login')
        }
      }
    } catch (error) {
      console.error('Error en verificación de token:', error)
    }
  }

  const startVerification = (skipInitialDelay = false) => {
    if (intervalId.value) return

    if (skipInitialDelay) {
      verifyAndRefreshToken()
      intervalId.value = window.setInterval(verifyAndRefreshToken, VERIFICATION_INTERVAL)
    } else {
      initialTimeoutId.value = window.setTimeout(() => {
        verifyAndRefreshToken()
        intervalId.value = window.setInterval(verifyAndRefreshToken, VERIFICATION_INTERVAL)
      }, INITIAL_DELAY)
    }
  }

  const stopVerification = () => {
    if (intervalId.value) {
      clearInterval(intervalId.value)
      intervalId.value = null
    }
    if (initialTimeoutId.value) {
      clearTimeout(initialTimeoutId.value)
      initialTimeoutId.value = null
    }
  }

  onUnmounted(() => stopVerification())

  return { startVerification, stopVerification }
}
