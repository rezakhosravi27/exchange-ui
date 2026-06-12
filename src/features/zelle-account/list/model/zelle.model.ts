import type z from 'zod';
import type { zelleItemSchemaAPI } from '../schemas/zelleItemAPI.schema';
import type { ZelleItemType } from '../types/zelleItem.type';

export const mapZelleAPIToZelleModel = (
  zelleAPI: z.infer<typeof zelleItemSchemaAPI>,
): ZelleItemType => ({
  account_holder: zelleAPI.account_holder,
  alias_type: zelleAPI.alias_type,
  created_at: zelleAPI.created_at,
  created_by: zelleAPI.created_by,
  customer_id: zelleAPI.customer_id,
  customer_name: zelleAPI.customer_name,
  id: zelleAPI.id,
  is_active: zelleAPI.is_active,
  updated_at: zelleAPI.updated_at,
  zelle_alis: zelleAPI.zelle_alis,
});
