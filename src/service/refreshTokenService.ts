import { refreshTokenError, refreshTokenResponse } from '@/shared/types/RefreshToken.ts'

export const RefreshToken = async (refreshToken: string) => {
  const url = import.meta.env.VITE_API_URL + '/token/refresh-token'

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    })

    if (response.ok) {
      const data = await response.json()
      return refreshTokenResponse.parse(data)
    } else {
      const errorData = await response.json()
      const error = refreshTokenError.parse(errorData)
      throw new Error(`Error al refrescar token: ${error.message}`)
    }
  } catch (error) {
    console.error('Error al refrescar token:', error)
    throw error
  }
}
