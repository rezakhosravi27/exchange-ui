import z from 'zod';
import { swishItemSchemaAPI } from './swishItemAPI.schema';

export const swishAPIResponseSchema = z.object({
  message: z.string(),
  data: swishItemSchemaAPI,
});
