import z from 'zod';
import { swishItemSchemaAPI } from './swishItemAPI.schema';

export const swishEditResponseSchema = z.object({
  message: z.string(),
  data: swishItemSchemaAPI,
});
