import z from 'zod';
import { userAPISchema } from './userAPI.schema';

export const userResponseSchema = z.object({
  data: userAPISchema,
  message: z.string(),
});
