import type z from 'zod';
import type { profileSchema } from '../schemas/profile.schema';

export type ProfileType = z.infer<typeof profileSchema>;
