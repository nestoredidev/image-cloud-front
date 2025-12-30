import { z } from 'zod'

export const logout = z.object({
  message: z.string(),
  token: z.string().nullable().optional(),
  tokenType: z.string(),
  refreshToken: z.string().nullable().optional(),
})

export type Logout = z.infer<typeof logout>
