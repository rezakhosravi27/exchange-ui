import z from 'zod';
import { zelleItemSchemaAPI } from './zelleItemAPI.schema';

export const zelleAPIResponseSchema = z.object({
  message: z.string(),
  data: zelleItemSchemaAPI,
});
