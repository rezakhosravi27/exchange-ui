import z from 'zod';
import { paypalItemAPISchema } from './paypalItemAPI.schema';

export const paypalAPIResponseSchema = z.object({
  message: z.string(),
  data: paypalItemAPISchema,
});
