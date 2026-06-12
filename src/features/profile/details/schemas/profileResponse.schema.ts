import z from 'zod';
import { profileSchema } from './profile.schema';

export const profileResponseSchema = z.object({
  message: z.string().nullish(),
  data: profileSchema,
});
