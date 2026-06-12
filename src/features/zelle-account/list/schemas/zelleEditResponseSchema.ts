import z from 'zod';
import { zelleItemSchemaAPI } from './zelleItemAPI.schema';

export const zelleEditResponseSchema = z.object({
  message: z.string(),
  data: zelleItemSchemaAPI,
});
