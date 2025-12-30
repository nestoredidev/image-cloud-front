<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'

interface Emits {
  (e: 'submit', data: { formData: FormData; service: 'cloudflare' | 'cloudinary' }): void
  (e: 'cancel'): void
}

const emit = defineEmits<Emits>()

const selectedFile = ref<File | null>(null)
const previewUrl = ref<string | null>(null)
const imageName = ref('')
const selectedService = ref<'cloudflare' | 'cloudinary'>('cloudflare')
const isDragging = ref(false)
const loading = ref(false)

const fileInput = ref<HTMLInputElement | null>(null)

const isValid = computed(() => {
  return selectedFile.value !== null && imageName.value.trim() !== ''
})

const handleFileSelect = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (target.files && target.files[0]) {
    processFile(target.files[0])
  }
}

const handleDrop = (event: DragEvent) => {
  isDragging.value = false
  const files = event.dataTransfer?.files
  if (files && files[0]) {
    processFile(files[0])
  }
}

const processFile = (file: File) => {
  if (!file.type.startsWith('image/')) {
    toast.error('Por favor selecciona un archivo de imagen válido')
    return
  }

  if (file.size > 10 * 1024 * 1024) {
    toast.error('El archivo no debe superar los 10MB')
    return
  }

  selectedFile.value = file
  imageName.value = file.name.replace(/\.[^/.]+$/, '')

  const reader = new FileReader()
  reader.onload = (e) => {
    previewUrl.value = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

const removeImage = () => {
  selectedFile.value = null
  previewUrl.value = null
  imageName.value = ''
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

const handleSubmit = async () => {
  if (!isValid.value) return

  loading.value = true
  try {
    const userId = await cookieStore.get('userId')
    const formData = new FormData()
    formData.append('userId', userId?.value || '')
    formData.append('file', selectedFile.value!)
    formData.append('name', imageName.value)

    emit('submit', { formData, service: selectedService.value })
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  removeImage()
  emit('cancel')
}

const openFileDialog = () => {
  fileInput.value?.click()
}
</script>

<template>
  <div class="space-y-6">
    <!-- Selector de servicio -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-3">
        Servicio de almacenamiento *
      </label>
      <div class="grid grid-cols-2 gap-4">
        <button
          type="button"
          :disabled="loading"
          @click="selectedService = 'cloudflare'"
          :class="[
            'relative p-4 border-2 rounded-lg transition-all duration-200 text-left',
            selectedService === 'cloudflare'
              ? 'border-purple-600 bg-purple-50'
              : 'border-gray-300 hover:border-gray-400 bg-white',
          ]"
        >
          <div class="flex items-start">
            <div
              :class="[
                'flex-shrink-0 w-5 h-5 rounded-full border-2 mt-0.5 mr-3',
                selectedService === 'cloudflare'
                  ? 'border-purple-600 bg-purple-600'
                  : 'border-gray-300',
              ]"
            >
              <svg
                v-if="selectedService === 'cloudflare'"
                class="w-full h-full text-white"
                fill="currentColor"
                viewBox="0 0 12 12"
              >
                <path
                  d="M3.707 5.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L5 6.586 3.707 5.293z"
                />
              </svg>
            </div>
            <div>
              <div class="font-medium text-gray-900">Cloudflare</div>
              <div class="text-sm text-gray-500 mt-1">Cloudflare Images</div>
            </div>
          </div>
        </button>

        <button
          type="button"
          :disabled="loading"
          @click="selectedService = 'cloudinary'"
          :class="[
            'relative p-4 border-2 rounded-lg transition-all duration-200 text-left',
            selectedService === 'cloudinary'
              ? 'border-purple-600 bg-purple-50'
              : 'border-gray-300 hover:border-gray-400 bg-white',
          ]"
        >
          <div class="flex items-start">
            <div
              :class="[
                'flex-shrink-0 w-5 h-5 rounded-full border-2 mt-0.5 mr-3',
                selectedService === 'cloudinary'
                  ? 'border-purple-600 bg-purple-600'
                  : 'border-gray-300',
              ]"
            >
              <svg
                v-if="selectedService === 'cloudinary'"
                class="w-full h-full text-white"
                fill="currentColor"
                viewBox="0 0 12 12"
              >
                <path
                  d="M3.707 5.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4a1 1 0 00-1.414-1.414L5 6.586 3.707 5.293z"
                />
              </svg>
            </div>
            <div>
              <div class="font-medium text-gray-900">Cloudinary</div>
              <div class="text-sm text-gray-500 mt-1">Cloudinary Cloud</div>
            </div>
          </div>
        </button>
      </div>
    </div>

    <!-- Nombre de la imagen -->
    <div>
      <label for="imageName" class="block text-sm font-medium text-gray-700 mb-2">
        Nombre de la imagen *
      </label>
      <input
        id="imageName"
        v-model="imageName"
        type="text"
        :disabled="loading"
        placeholder="Ej: Logo de la empresa"
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
      />
    </div>

    <!-- Área de carga -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2"> Seleccionar imagen * </label>

      <!-- Drop Zone -->
      <div
        v-if="!previewUrl"
        :class="[
          'border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200',
          isDragging
            ? 'border-purple-500 bg-purple-50'
            : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50',
        ]"
        @click="openFileDialog"
        @dragover.prevent="isDragging = true"
        @dragleave.prevent="isDragging = false"
        @drop.prevent="handleDrop"
      >
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          class="hidden"
          :disabled="loading"
          @change="handleFileSelect"
        />

        <svg
          class="mx-auto h-12 w-12 text-gray-400 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>

        <p class="text-sm text-gray-600 mb-2">
          <span class="font-semibold text-purple-600">Haz clic para seleccionar</span>
          o arrastra y suelta
        </p>
        <p class="text-xs text-gray-500">PNG, JPG, GIF hasta 10MB</p>
      </div>

      <!-- Preview -->
      <div v-else class="relative border-2 border-gray-200 rounded-xl p-4">
        <div class="flex items-start gap-4">
          <img :src="previewUrl" :alt="imageName" class="w-32 h-32 object-cover rounded-lg" />
          <div class="flex-1">
            <p class="font-medium text-gray-900">{{ selectedFile?.name }}</p>
            <p class="text-sm text-gray-500 mt-1">
              {{ (selectedFile!.size / 1024).toFixed(2) }} KB
            </p>
          </div>
          <button
            type="button"
            :disabled="loading"
            @click="removeImage"
            class="text-red-500 hover:text-red-700 transition-colors p-2 rounded-lg hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Botones de acción -->
    <div class="flex justify-end gap-3 pt-4">
      <button
        type="button"
        :disabled="loading"
        @click="handleCancel"
        class="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Cancelar
      </button>
      <button
        type="button"
        :disabled="!isValid || loading"
        @click="handleSubmit"
        class="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      >
        <svg v-if="loading" class="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          />
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        {{ loading ? 'Subiendo...' : 'Subir imagen' }}
      </button>
    </div>
  </div>
</template>

<style scoped></style>
