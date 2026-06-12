import z from 'zod';
import { swishItemSchemaAPI } from './swishItemAPI.schema';

export const swishCreateResponse = z.object({
  message: z.string(),
  data: swishItemSchemaAPI.omit({ customer_name: true }),
});
