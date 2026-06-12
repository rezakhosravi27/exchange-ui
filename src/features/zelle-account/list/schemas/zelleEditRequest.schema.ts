import z from 'zod';
import { zelleItemSchemaAPI } from './zelleItemAPI.schema';

export const zelleEditRequestSchema = zelleItemSchemaAPI.pick({
  account_holder: true,
  zelle_alis: true,
  alias_type: true,
  is_active: true,
  customer_id: true,
}).extend({
  id: z.number(),
});
