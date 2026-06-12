import z from 'zod';
import { paypalItemAPISchema } from './paypalItemAPI.schema';

export const paypalEditResponseSchema = z.object({
  message: z.string(),
  data: paypalItemAPISchema,
});
