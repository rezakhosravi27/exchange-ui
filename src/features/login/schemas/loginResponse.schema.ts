import z from 'zod';
import { UserRole } from '@/shared/types/userRoles.type';

export const loginResponseSchema = z.object({
  user: z.object({
    id: z.number(),
    first_name: z.string(),
    last_name: z.string(),
    username: z.string(),
    mobile_number: z.string(),
    email: z.string().email(),
    national_code: z.string(),
    email_verified_at: z.string().nullable(),
    deleted_at: z.string().nullable(),
    created_at: z.string(),
    updated_at: z.string(),
  }),
  role: z.array(
    z.enum([UserRole.owner, UserRole.operator, UserRole.accountant]),
  ),
  access_token: z.string(),
  expires_at: z.number(),
});
