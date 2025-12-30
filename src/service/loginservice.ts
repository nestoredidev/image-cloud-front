import { type LoginRequest, loginRequest, loginResponse } from '@/shared/types/Login.ts'
import { errors } from '@/shared/types/Errors.ts'

export const Login = async (format: LoginRequest) => {
  const url = import.meta.env.VITE_API_URL + `/auth/login`
  const parse = loginRequest.parse({
    username: format.username,
    password: format.password,
  })
  const request = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(parse),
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
  const parsed = loginResponse.parse(response)
  if (!parsed) {
    throw new Error('El servidor no responde correctamente')
  }
  return parsed
}
