import type z from 'zod';
import type { userAPISchema } from '../schemas/userAPI.schema';

export type UserAPIType = z.infer<typeof userAPISchema>;
