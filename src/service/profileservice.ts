import { profile } from '@/shared/types/Users.ts'

export const getProfile = async () => {
  const userId = await cookieStore.get('userId')
  const url = import.meta.env.VITE_API_URL + `/users/profile?userId=${userId?.value}`
  const token = await cookieStore.get('token')

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token?.value}`,
    },
  })
  if (!response.ok) {
    throw new Error(`Error al obtener el perfil: ${response.status}`)
  }
  const data = await response.json()
  console.log(data)
  const parsed = profile.parse(data)
  if (!parsed) {
    throw new Error('Error al parsear el perfil')
  }
  return parsed
}
