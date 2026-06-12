import type { userResponseSchema } from '../schemas/userResponse.schema';
import type z from 'zod';

export type UserResponseType = z.infer<typeof userResponseSchema>;
