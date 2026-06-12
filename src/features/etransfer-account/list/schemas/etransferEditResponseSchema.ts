import z from 'zod';
import { etransferItemSchemaAPI } from './etransferItemAPI.schema';

export const etransferEditResponseSchema = z.object({
  message: z.string(),
  data: etransferItemSchemaAPI,
});
