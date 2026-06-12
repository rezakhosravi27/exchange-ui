import type z from 'zod';
import type { swishItemSchemaAPI } from '../schemas/swishItemAPI.schema';
import type { SwishItemType } from '../types/swishItem.type';

export const mapSwishAPIToSwishModel = (
  swishAPI: z.infer<typeof swishItemSchemaAPI>,
): SwishItemType => ({
  id: swishAPI.id,
  created_by: swishAPI.created_by,
  customer_id: swishAPI.customer_id,
  customer_name: swishAPI.customer_name,
  account_holder: swishAPI.account_holder,
  phone_number: swishAPI.phone_number,
  mobile_number: swishAPI.mobile_number,
  id_number: swishAPI.id_number,
  is_active: swishAPI.is_active,
  created_at: swishAPI.created_at,
  updated_at: swishAPI.updated_at,
});
