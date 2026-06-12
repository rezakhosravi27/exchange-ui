import type zod from 'zod';
import type { loginSchema } from '../schemas/login.schema';

export type LoginType = zod.infer<typeof loginSchema>;
