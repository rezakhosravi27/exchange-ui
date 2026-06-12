import z from 'zod';
import { etransferItemSchemaAPI } from './etransferItemAPI.schema';

export const etransferCreateResponse = z.object({
  message: z.string(),
  data: etransferItemSchemaAPI.omit({ customer_name: true }),
});
