import { defineStore } from 'pinia'
import { ref } from 'vue'
import { Login } from '@/service/loginservice'
import { Logout } from '@/service/logoutservice'
import { RefreshToken } from '@/service/refreshTokenService'
import { verifyToken } from '@/service/verifyTokenService'
import type { LoginRequest, LoginResponse } from '@/shared/types/Login'

interface User {
  id: string
  username: string
  role: string
}

interface AuthError {
  status: number
  details?: string[]
  message?: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const refreshToken = ref<string | null>(null)
  const isAuthenticated = ref<boolean>(false)
  const isRefreshing = ref<boolean>(false)
  const justLoggedIn = ref<boolean>(false) // Nuevo: indica si acaba de hacer login

  const initializeAuth = async () => {
    const tokenCookie = await cookieStore.get('token')
    const userCookie = await cookieStore.get('username')
    const roleCookie = await cookieStore.get('role')
    const userIdCookie = await cookieStore.get('userId')
    const refreshTokenCookie = await cookieStore.get('refresh-token')

    if (tokenCookie?.value && userCookie?.value && roleCookie?.value && userIdCookie?.value) {
      token.value = tokenCookie.value
      refreshToken.value = refreshTokenCookie?.value || null
      user.value = {
        id: userIdCookie.value,
        username: userCookie.value,
        role: roleCookie.value,
      }
      isAuthenticated.value = true
      justLoggedIn.value = false // No viene de login reciente
    }
  }

  const setAuth = async (authData: LoginResponse) => {
    user.value = {
      id: authData.id,
      username: authData.username,
      role: authData.role,
    }
    token.value = authData.token
    refreshToken.value = authData.refreshToken
    isAuthenticated.value = true
    justLoggedIn.value = true // Marca como login reciente

    await cookieStore.set('token', authData.token)
    await cookieStore.set('username', authData.username)
    await cookieStore.set('role', authData.role)
    await cookieStore.set('userId', authData.id)
    await cookieStore.set('refresh-token', authData.refreshToken)

    // Después de 30 segundos, ya no se considera login reciente
    setTimeout(() => {
      justLoggedIn.value = false
    }, 30000)
  }

  const login = async (credentials: LoginRequest) => {
    const response = await Login(credentials)

    if (response.status && 'token' in response) {
      await setAuth(response as LoginResponse)
    }

    return response
  }

  const logout = async () => {
    try {
      await Logout()
    } catch (error) {
      console.error('Error al hacer logout:', error)
    } finally {
      user.value = null
      token.value = null
      refreshToken.value = null
      isAuthenticated.value = false
      isRefreshing.value = false
      justLoggedIn.value = false

      await cookieStore.delete('token')
      await cookieStore.delete('username')
      await cookieStore.delete('role')
      await cookieStore.delete('userId')
      await cookieStore.delete('refresh-token')
    }
  }

  const verifyTokenOnError = async (): Promise<boolean> => {
    if (!token.value) return false

    try {
      const result = await verifyToken(token.value)
      return result.isValid
    } catch (error) {
      const authError = error as AuthError
      if (
        authError.status === 400 &&
        authError.details?.some((detail: string) => detail.includes('expired'))
      ) {
        return false
      }
      console.error('Error verificando token:', error)
      return false
    }
  }

  const refreshAuthToken = async (): Promise<boolean> => {
    if (!refreshToken.value) {
      console.log('No hay refresh token disponible')
      await logout()
      return false
    }

    if (isRefreshing.value) {
      return false
    }

    isRefreshing.value = true

    try {
      const data = await RefreshToken(refreshToken.value)
      token.value = data.token

      if (data.refreshToken) {
        refreshToken.value = data.refreshToken
        await cookieStore.set('refresh-token', data.refreshToken)
      }

      await cookieStore.set('token', data.token)
      console.log('Token refrescado exitosamente')
      return true
    } catch (error) {
      console.error('Error al refrescar token:', error)
      await logout()
      return false
    } finally {
      isRefreshing.value = false
    }
  }

  const handleAuthenticatedRequest = async <T>(requestFn: () => Promise<T>): Promise<T> => {
    if (!token.value) {
      throw new Error('No hay token disponible')
    }

    try {
      return await requestFn()
    } catch (error) {
      const authError = error as AuthError
      if (
        authError.status === 400 &&
        authError.details?.some((detail: string) => detail.includes('expired'))
      ) {
        console.log('Token expirado detectado, refrescando...')

        const refreshed = await refreshAuthToken()
        if (refreshed) {
          return await requestFn()
        } else {
          throw new Error('No se pudo refrescar el token')
        }
      }

      throw error
    }
  }

  const isTokenAvailable = (): boolean => {
    return !!token.value && isAuthenticated.value
  }

  return {
    user,
    token,
    refreshToken,
    isAuthenticated,
    isRefreshing,
    justLoggedIn,
    setAuth,
    login,
    logout,
    verifyTokenOnError,
    refreshAuthToken,
    handleAuthenticatedRequest,
    isTokenAvailable,
    initializeAuth,
  }
})
