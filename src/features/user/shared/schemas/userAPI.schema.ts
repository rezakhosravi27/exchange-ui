import z from 'zod';
import { UserRole } from '@/shared/types/userRoles.type';

export const userAPISchema = z
  .object({
    id: z.number().int().positive(),
    first_name: z.string().min(1),
    last_name: z.string().min(1),
    username: z.string().min(1),
    mobile_number: z.string(),
    email: z.string().email(),
    national_code: z.string(),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
    role: z.array(
      z.enum([UserRole.owner, UserRole.operator, UserRole.accountant]),
    ),
  })
  .partial();
