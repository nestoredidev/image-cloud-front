<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { toast } from 'vue-sonner'
import { useImageStore } from '@/stores/imageStore'
import ModalComponent from '@/components/Modal.vue'
import ImageForm from '@/components/ImageForm.vue'
import ImageGrid from '@/components/ImageGrid.vue'
import PaginationComponent from '@/components/Pagination.vue'

const imageStore = useImageStore()
const showUploadModal = ref(false)
const currentPage = ref(1) // Mantener en 1 para la UI
const pageSize = ref(6)

onMounted(async () => {
  await loadImages()
})

const loadImages = async () => {
  try {
    // Restar 1 porque el backend usa páginas basadas en 0
    await imageStore.fetchImages(currentPage.value - 1, pageSize.value)
    console.log('Imágenes cargadas:', imageStore.images.data)
  } catch (error) {
    console.error('Error al cargar imágenes:', error)
  }
}

const handleImageUpload = async (data: {
  formData: FormData
  service: 'cloudflare' | 'cloudinary'
}) => {
  try {
    if (data.service === 'cloudflare') {
      await imageStore.uploadImageCloudflare(data.formData)
    } else {
      await imageStore.uploadImageCloudinary(data.formData)
    }
    toast.success(`Imagen subida exitosamente a ${data.service}`)
    showUploadModal.value = false
    currentPage.value = 1
    await loadImages()
  } catch (error) {
    toast.error('Error al subir la imagen')
    console.error(error)
  }
}

const handlePageChange = async (page: number) => {
  currentPage.value = page
  await loadImages()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
const handleDeleteImage = async (id: number) => {
  try {
    await imageStore.deleteImage(id)
    toast.success('Imagen eliminada exitosamente')
    await loadImages()
  } catch (error) {
    toast.error('Error al eliminar la imagen')
    console.error(error)
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 py-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="mb-8">
        <a href="/" class="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Volver al inicio
        </a>

        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Galería de Imágenes</h1>
            <p class="mt-2 text-gray-600">
              Gestiona y visualiza todas tus imágenes
              <span v-if="imageStore.images.total_elements > 0" class="text-purple-600 font-medium">
                ({{ imageStore.images.total_elements }} total)
              </span>
            </p>
          </div>

          <button
            type="button"
            @click="showUploadModal = true"
            class="inline-flex items-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Subir imagen
          </button>
        </div>
      </div>

      <!-- Error State -->
      <div v-if="imageStore.error" class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <div class="flex items-center">
          <svg
            class="w-6 h-6 text-red-600 mr-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div>
            <h3 class="text-red-800 font-medium">Error al cargar imágenes</h3>
            <p class="text-red-600 text-sm mt-1">{{ imageStore.error }}</p>
          </div>
        </div>
      </div>

      <!-- Images Grid -->
      <ImageGrid
        :images="imageStore.images.data"
        :loading="imageStore.loading"
        :delete-image="handleDeleteImage"
      >
        <template #empty-action>
          <button
            type="button"
            @click="showUploadModal = true"
            class="mt-4 inline-flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Subir primera imagen
          </button>
        </template>
      </ImageGrid>

      <!-- Pagination -->
      <PaginationComponent
        :current-page="currentPage"
        :total-pages="imageStore.images.total_pages"
        :has-next="imageStore.images.has_next"
        :has-previous="imageStore.images.has_previous"
        @change="handlePageChange"
      />
    </div>

    <!-- Modal de subida -->
    <ModalComponent v-model="showUploadModal" title="Subir nueva imagen" size="lg">
      <ImageForm @submit="handleImageUpload" @cancel="showUploadModal = false" />
    </ModalComponent>
  </div>
</template>
