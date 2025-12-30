import { z } from 'zod'

export const refreshTokenResponse = z.object({
  message: z.string(),
  token: z.string(),
  refreshToken: z.string().optional(),
  tokenType: z.string().optional(),
})

export const refreshTokenError = z.object({
  message: z.string(),
  status: z.number(),
  timestamp: z.string(),
  details: z.array(z.string()).optional(),
})

export type RefreshTokenResponse = z.infer<typeof refreshTokenResponse>
export type RefreshTokenError = z.infer<typeof refreshTokenError>
