import z from 'zod';
import { UserRole } from '@/shared/types/userRoles.type';

export const profileSchema = z.object({
  id: z.number().int().positive(),
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  username: z.string().min(1),
  mobile_number: z.string(),
  email: z.string().min(1),
  national_code: z.string(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  email_verified_at: z.string().datetime().nullable().optional(),
  deleted_at: z.string().datetime().nullable().optional(),
  role: z.array(z.enum([UserRole.owner, UserRole.operator, UserRole.accountant])).optional(),
});
