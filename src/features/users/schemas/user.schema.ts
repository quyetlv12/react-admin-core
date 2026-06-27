import { z } from 'zod'

export const userSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.email('Valid email is required'),
  role: z.enum(['admin', 'manager', 'viewer']),
  status: z.enum(['active', 'invited', 'suspended']),
  department: z.string().min(2, 'Department is required'),
  lastActiveAt: z.string().min(1, 'Last active date is required'),
  notes: z.string().optional(),
  receivesReports: z.boolean(),
  focusAreas: z.array(z.string()),
  avatar: z.any().optional(),
})

export type UserFormValues = z.infer<typeof userSchema>
