export const getAllImages = async () => {
  const url = import.meta.env.VITE_API_URL + `/images`
  const token = await cookieStore.get('token')

  if (!token?.value) {
    throw new Error('Token no disponible')
  }

  console.log(token?.value)
  console.log(url)

  try {
    const request = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.value}`,
      },
    })

    if (request.status === 401) {
      throw new Error('No autorizado - Token inválido o expirado')
    }

    if (!request.ok) {
      throw new Error(`Error al obtener imágenes: ${request.status}`)
    }

    return await request.json()
  } catch (error) {
    console.error('Fetch error:', error)
    throw error
  }
}
