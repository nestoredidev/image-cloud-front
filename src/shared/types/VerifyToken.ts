import { z } from 'zod'

export const tokenVerificationSuccess = z.object({
  id: z.string(),
  role: z.string(),
  username: z.string(),
  message: z.string(),
  token: z.string().nullable(),
  status: z.boolean(),
  refreshToken: z.string().nullable(),
})

export const tokenVerificationError = z.object({
  message: z.string(),
  status: z.number(),
  timestamp: z.string(),
  details: z.array(z.string()).optional(),
})

export type TokenVerificationSuccess = z.infer<typeof tokenVerificationSuccess>
export type TokenVerificationError = z.infer<typeof tokenVerificationError>
