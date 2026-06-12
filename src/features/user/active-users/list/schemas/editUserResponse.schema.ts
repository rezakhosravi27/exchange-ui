import z from 'zod';
import { UserRole } from '@/shared/types/userRoles.type';

export const editUserResponseSchema = z.object({
  message: z.string(),
  data: z.object({
    id: z.number().int().positive(),
    first_name: z.string().min(1),
    last_name: z.string().min(1),
    username: z.string().min(1),
    mobile_number: z.string(),
    email: z.string().email(),
    national_code: z.string(),
    password: z.string().min(8, 'Password must be at least 8 characters long'),
    role: z.enum([UserRole.owner, UserRole.operator, UserRole.accountant]),
  }),
});
