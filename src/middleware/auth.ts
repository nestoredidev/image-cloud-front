// TypeScript
import { useAuthStore } from '@/stores/auth'
import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'

let authInitialized = false

const publicRoutes = ['/login', '/register']

export const authGuard = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authStore = useAuthStore()

  if (!authInitialized) {
    await authStore.initializeAuth()
    authInitialized = true
  }

  const isPublicRoute = publicRoutes.includes(to.path)

  if (isPublicRoute && authStore.isAuthenticated) {
    next('/')
    return
  }

  if (isPublicRoute) {
    next()
    return
  }

  if (!authStore.isAuthenticated || !authStore.isTokenAvailable()) {
    next('/login')
    return
  }

  next()
}
