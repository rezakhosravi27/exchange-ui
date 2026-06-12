import z from 'zod';
import { UserRole } from '@/shared/types/userRoles.type';

export const addUserSchema = z.object({
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  username: z.string().min(1),
  mobile_number: z.string(),
  email: z.string().email(),
  national_code: z.string(),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  role: z.enum([UserRole.owner, UserRole.operator, UserRole.accountant]),
});
