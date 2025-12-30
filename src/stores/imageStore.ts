import { defineStore } from 'pinia'
import { ref } from 'vue'
import { type ImagesList, imagesSchema } from '@/shared/types/Images.ts'

export const useImageStore = defineStore('images', () => {
  const images = ref<ImagesList>({
    status: 0,
    message: '',
    data: [],
    page: 1,
    size: 6,
    total_elements: 0,
    total_pages: 0,
    has_next: false,
    has_previous: false,
  })
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchImages = async (page: number = 1, size: number = 6) => {
    loading.value = true
    error.value = null
    const userId = await cookieStore.get('userId')

    try {
      const url = `${import.meta.env.VITE_API_URL}/images/user?userId=${userId?.value}&page=${page}&size=${size}`
      const token = await cookieStore.get('token')

      if (!token?.value) {
        throw new Error('Token no disponible')
      }

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token.value}`,
        },
        credentials: 'include',
      })

      if (response.status === 401) {
        throw new Error('No autorizado - Token inválido o expirado')
      }

      if (!response.ok) {
        throw new Error(`Error al obtener imágenes: ${response.status}`)
      }

      const data = await response.json()
      const parsed = imagesSchema.parse(data)

      images.value = parsed
      return images.value
    } catch (err) {
      error.value = (err as Error).message
      throw err
    } finally {
      loading.value = false
    }
  }

  const uploadImageCloudflare = async (formData: FormData) => {
    try {
      const url = import.meta.env.VITE_API_URL + `/cloudflare/images/upload`
      const token = await cookieStore.get('token')

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token?.value}`,
        },
        body: formData,
      })
      if (!response.ok) {
        throw new Error(`Error al subir la imagen: ${response.status}`)
      }
      const data = await response.json()
      return data
    } catch (err) {
      throw new Error((err as Error).message)
    }
  }

  const uploadImageCloudinary = async (formData: FormData) => {
    try {
      const url = import.meta.env.VITE_API_URL + `/image/upload`
      const token = await cookieStore.get('token')

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token?.value}`,
        },
        body: formData,
      })
      if (!response.ok) {
        throw new Error(`Error al subir la imagen: ${response.status}`)
      }
      const data = await response.json()
      return data
    } catch (err) {
      throw new Error((err as Error).message)
    }
  }

  const deleteImageCloudflare = async (id: number) => {
    try {
      const urlCloudflare = `${import.meta.env.VITE_API_URL}/cloudflare/images/delete/${id}`
      const token = await cookieStore.get('token')

      const response = await fetch(urlCloudflare, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token?.value}`,
        },
      })

      if (!response.ok) {
        throw new Error(`Error al eliminar la imagen: ${response.status}`)
      }
      const data = await response.json()
      console.log(data)
      return data
    } catch (err) {
      throw new Error((err as Error).message)
    }
  }
  const deleteImageCloudinary = async (id: number) => {
    try {
      const urlCloudflare = `${import.meta.env.VITE_API_URL}/image/delete/${id}`
      const token = await cookieStore.get('token')

      const response = await fetch(urlCloudflare, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token?.value}`,
        },
      })

      if (!response.ok) {
        throw new Error(`Error al eliminar la imagen: ${response.status}`)
      }
      const data = await response.json()
      console.log(data)
      return data
    } catch (err) {
      throw new Error((err as Error).message)
    }
  }
  const deleteImage = async (id: number) => {
    try {
      // Buscar la imagen en el store
      const image = images.value.data.find(img => img.id === id)

      if (!image) {
        throw new Error('Imagen no encontrada')
      }

      // Determinar el servicio por la longitud del imagenId
      const imagenIdLength = image.imagenId.toString().length
      let service: 'cloudflare' | 'cloudinary'

      if (imagenIdLength > 20) {
        service = 'cloudflare'
      } else if (imagenIdLength === 20) {
        service = 'cloudinary'
      } else {
        throw new Error('ID de imagen inválido')
      }

      // Llamar al método correspondiente usando el imagenId
      if (service === 'cloudflare') {
        return await deleteImageCloudflare(image.id)
      } else {
        return await deleteImageCloudinary(image.id)
      }
    } catch (err) {
      throw new Error((err as Error).message)
    }
  }

  return {
    images,
    loading,
    error,
    uploadImageCloudflare,
    fetchImages,
    uploadImageCloudinary,
    deleteImageCloudflare,
    deleteImageCloudinary,
    deleteImage,
  }
})
