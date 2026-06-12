import z from 'zod';
import { zelleItemSchemaAPI } from './zelleItemAPI.schema';

export const zelleCreateResponse = z.object({
  message: z.string(),
  data: zelleItemSchemaAPI.omit({ customer_name: true }),
});
