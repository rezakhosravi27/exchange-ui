import type z from 'zod';
import type { etransferItemSchemaAPI } from '../schemas/etransferItemAPI.schema';
import type { EtransferItemType } from '../types/etransferItem.type';

export const mapEtransferAPIToEtransferModel = (
  etransferAPI: z.infer<typeof etransferItemSchemaAPI>,
): EtransferItemType => ({
  id: etransferAPI.id,
  created_by: etransferAPI.created_by,
  customer_id: etransferAPI.customer_id,
  customer_name: etransferAPI.customer_name,
  account_holder: etransferAPI.account_holder,
  email: etransferAPI.email,
  mobile_number: etransferAPI.mobile_number,
  id_number: etransferAPI.id_number,
  is_active: etransferAPI.is_active,
  created_at: etransferAPI.created_at,
  updated_at: etransferAPI.updated_at,
});
