import z from 'zod';
import { etransferItemSchemaAPI } from './etransferItemAPI.schema';

export const etransferAPIResponseSchema = z.object({
  message: z.string(),
  data: etransferItemSchemaAPI,
});
