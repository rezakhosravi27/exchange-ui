import { etransferItemSchemaAPI } from './etransferItemAPI.schema';

export const etransferCreateFormSchema = etransferItemSchemaAPI.pick({
  customer_id: true,
  account_holder: true,
  email: true,
  is_active: true,
});
