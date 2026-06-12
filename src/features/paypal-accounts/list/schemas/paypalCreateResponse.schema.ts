import z from 'zod';
import { paypalItemAPISchema } from './paypalItemAPI.schema';

export const paypalCreateResponseSchema = z.object({
  message: z.string(),
  data: paypalItemAPISchema.omit({ customer_name: true }),
});
