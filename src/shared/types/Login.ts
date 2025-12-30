import { z } from 'zod'

export const loginRequest = z.object({
  username: z.string().min(6, 'El nombre de usuario debe tener al menos 6 caracteres'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
})

export const loginResponse = z.object({
  id: z.string(),
  role: z.string(),
  username: z.string(),
  message: z.string(),
  token: z.string(),
  status: z.boolean(),
  refreshToken: z.string(),
})

export type LoginRequest = z.infer<typeof loginRequest>
export type LoginResponse = z.infer<typeof loginResponse>
