<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
  modelValue: string | number
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: string
  helperText?: string
  variant?: 'default' | 'outlined' | 'filled'
  size?: 'small' | 'medium' | 'large'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  variant: 'default',
  size: 'medium',
  disabled: false,
  required: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const isFocused = ref(false)
const inputId = computed(() => `input-${Math.random().toString(36).substring(7)}`)

const inputClasses = computed(() => {
  const baseClasses =
    'w-full border rounded-lg transition-all duration-200 font-medium text-gray-900 placeholder-gray-500'

  const variantClasses = {
    default: 'bg-white border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200',
    outlined: 'bg-transparent border-2 border-gray-300 focus:border-blue-500',
    filled:
      'bg-gray-50 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200',
  }

  const sizeClasses = {
    small: 'px-3 py-2 text-sm',
    medium: 'px-4 py-3',
    large: 'px-5 py-4 text-lg',
  }

  const stateClasses = []
  if (props.disabled) stateClasses.push('bg-gray-100 text-gray-500 cursor-not-allowed')
  if (props.error) stateClasses.push('border-red-500 focus:border-red-500 focus:ring-red-200')
  if (isFocused.value && !props.error) stateClasses.push('border-blue-500')

  return [
    baseClasses,
    variantClasses[props.variant],
    sizeClasses[props.size],
    ...stateClasses,
  ].join(' ')
})

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = props.type === 'number' ? Number(target.value) : target.value
  emit('update:modelValue', value)
}

const handleFocus = (event: FocusEvent) => {
  isFocused.value = true
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  isFocused.value = false
  emit('blur', event)
}
</script>

<template>
  <div class="flex flex-col gap-2">
    <label v-if="label" :for="inputId" class="block text-sm font-semibold text-gray-700">
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1">*</span>
    </label>

    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="inputClasses"
      @input="handleInput"
      @blur="handleBlur"
      @focus="handleFocus"
    />

    <div v-if="error" class="text-sm text-red-600">
      {{ error }}
    </div>

    <div v-if="helperText && !error" class="text-sm text-gray-600">
      {{ helperText }}
    </div>
  </div>
</template>
