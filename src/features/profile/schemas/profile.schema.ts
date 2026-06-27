import { z } from 'zod'

export const profileSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phone: z.string().optional(),
  department: z.string().optional(),
  bio: z.string().max(300, 'Bio must be 300 characters or fewer').optional(),
})

export type ProfileFormValues = z.infer<typeof profileSchema>
