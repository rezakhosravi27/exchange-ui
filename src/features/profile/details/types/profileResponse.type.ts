import type z from 'zod';
import type { profileResponseSchema } from '../schemas/profileResponse.schema';

export type ProfileResponseType = z.infer<typeof profileResponseSchema>;
