import { swishItemSchemaAPI } from './swishItemAPI.schema';

export const swishCreateFormSchema = swishItemSchemaAPI.pick({
  customer_id: true,
  account_holder: true,
  phone_number: true,
  is_active: true,
});
