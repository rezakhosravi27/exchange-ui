import { zelleItemSchema } from './zelleItem.schema';

export const zelleEditForm = zelleItemSchema.pick({
  account_holder: true,
  zelle_alis: true,
  alias_type: true,
  is_active: true,
  customer_id: true,
});
