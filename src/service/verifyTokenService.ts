import { tokenVerificationSuccess, tokenVerificationError } from '@/shared/types/VerifyToken.ts'

export const verifyToken = async (token: string) => {
  const url = import.meta.env.VITE_API_URL + '/auth/verify-token'

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', token },
    })

    if (response.ok) {
      const data = await response.json()
      return {
        isValid: true,
        data: tokenVerificationSuccess.parse(data),
      }
    } else {
      const errorData = await response.json()
      return {
        isValid: false,
        error: tokenVerificationError.parse(errorData),
      }
    }
  } catch (error) {
    console.error('Error verificando token:', error)
    return {
      isValid: false,
      error: {
        message: 'Error de conexión al verificar token',
        status: 500,
        timestamp: new Date().toISOString().split('T')[0],
      },
    }
  }
}
