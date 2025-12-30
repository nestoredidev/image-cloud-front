import { logout } from '@/shared/types/Logout.ts'

export const Logout = async () => {
  const userId = await cookieStore.get('userId')
  const token = await cookieStore.get('token')
  const url = import.meta.env.VITE_API_URL + `/token/logout?userId=${userId?.value}`
  const request = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token?.value}`,
    },
  })
  if (!request.ok) {
    throw new Error('Error en la solicitud de cierre de sesión')
  }
  const response = await request.json()
  console.log('respose logout', response)
  await cookieStore.delete('token')
  await cookieStore.delete('username')
  await cookieStore.delete('role')
  await cookieStore.delete('userId')
  await cookieStore.delete('refresh-token')
  const parsed = logout.parse(response)
  if (!parsed) {
    throw new Error('El servidor no responde correctamente')
  }
  return parsed
}
