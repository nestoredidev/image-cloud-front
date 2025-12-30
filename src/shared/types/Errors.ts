import { z } from 'zod'

export const errors = z.object({
  message: z.string(),
  status: z.number(),
  timestamp: z.string(),
  details: z.array(z.string()).optional(),
})

export type Errors = z.infer<typeof errors>
