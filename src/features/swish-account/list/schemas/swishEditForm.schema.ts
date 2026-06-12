import { swishItemSchema } from './swishItem.schema';

export const swishEditForm = swishItemSchema.pick({
  account_holder: true,
  phone_number: true,
  is_active: true,
});
