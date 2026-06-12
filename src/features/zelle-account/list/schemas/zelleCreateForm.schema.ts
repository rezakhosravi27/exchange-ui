import { zelleItemSchemaAPI } from './zelleItemAPI.schema';

export const zelleCreateFormSchema = zelleItemSchemaAPI.pick({
  customer_id: true,
  account_holder: true,
  zelle_alis: true,
  alias_type: true,
  is_active: true,
});
