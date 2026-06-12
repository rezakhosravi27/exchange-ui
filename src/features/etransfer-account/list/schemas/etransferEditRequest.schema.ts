import z from 'zod';
import { etransferItemSchemaAPI } from './etransferItemAPI.schema';

export const etransferEditRequestSchema = etransferItemSchemaAPI.pick({
  account_holder: true,
  email: true,
  is_active: true,
}).extend({
  id: z.number(),
});
