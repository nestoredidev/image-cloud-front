import { registerRequest, type RegisterRequest, registerResponse } from '@/shared/types/Register.ts'
import { errors } from '@/shared/types/Errors.ts'

export const Register = async (format: RegisterRequest) => {
  const url = import.meta.env.VITE_API_URL + `/auth/signup`
  const parse = registerRequest.safeParse({
    username: format.username,
    password: format.password,
    email: format.email,
    rol: format.rol,
  })
  if (!parse.success) {
    throw new Error(parse.error.issues.map((i) => i.message).join(', '))
  }

  const request = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(parse.data), // Cambiado de parse a parse.data
  })
  if (!request.ok) {
    const response = await request.json()
    const parsed = errors.parse(response)
    if (!parsed) {
      throw new Error('El servidor no responde correctamente')
    }
    return parsed
  }

  const response = await request.json()
  const parsed = registerResponse.parse(response)
  if (!parsed) {
    throw new Error('El servidor no responde correctamente')
  }
  return parsed
}
