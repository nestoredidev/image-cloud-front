import { z } from 'zod'
export const UserSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string(),
  rol: z.array(z.string()),
})
export const profile = z.object({
  status: z.number(),
  message: z.string(),
  data: z.array(UserSchema),
})

export type User = z.infer<typeof UserSchema>
export type Profile = z.infer<typeof profile>
