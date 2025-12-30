import { z } from 'zod'

export const imageSchema = z.object({
  id: z.number(),
  name: z.string(),
  imagenId: z.string(),
  imageUrl: z.string(),
  author: z.string(),
})

export const imagesSchema = z.object({
  status: z.number(),
  message: z.string(),
  data: z.array(imageSchema),
  page: z.number(),
  size: z.number(),
  total_elements: z.number(),
  total_pages: z.number(),
  has_next: z.boolean(),
  has_previous: z.boolean(),
})

export const deleteImageSchema = z.object({
  status: z.number(),
  data: z.array(z.string()),
  message: z.string(),
})

// Typescript types (opcionales)
export type ImageItem = z.infer<typeof imageSchema>
export type ImagesList = z.infer<typeof imagesSchema>
