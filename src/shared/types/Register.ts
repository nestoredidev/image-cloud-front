import { z } from 'zod'

export const registerRequest = z.object({
  username: z
    .string('El nombre de usuario es requerido')
    .min(3, 'El nombre de usuario debe tener al menos 3 caracteres')
    .max(30, 'El nombre de usuario no puede exceder 30 caracteres')
    .regex(
      /^[a-zA-Z0-9_]+$/,
      'El nombre de usuario solo puede contener letras, números y guiones bajos',
    ),
  password: z
    .string('La contraseña es requerida')
    .min(8, 'La contraseña debe tener al menos 8 caracteres')
    .max(100, 'La contraseña no puede exceder 100 caracteres')
    .regex(/[A-Z]/, 'La contraseña debe contener al menos una letra mayúscula')
    .regex(/[a-z]/, 'La contraseña debe contener al menos una letra minúscula')
    .regex(/[0-9]/, 'La contraseña debe contener al menos un número')
    .regex(/[^A-Za-z0-9]/, 'La contraseña debe contener al menos un carácter especial'),
  email: z.string('El correo electrónico es requerido').toLowerCase(),
  rol: z.array(z.string()),
})

export const registerResponse = z.object({
  id: z.string(),
  role: z.string(),
  username: z.string(),
  message: z.string(),
  token: z.string().nullable(),
  status: z.boolean(),
  refreshToken: z.string().nullable(),
})
export type RegisterRequest = z.infer<typeof registerRequest>
export type RegisterResponse = z.infer<typeof registerResponse>
