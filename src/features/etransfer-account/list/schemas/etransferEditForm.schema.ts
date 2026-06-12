import { etransferItemSchema } from './etransferItem.schema';

export const etransferEditForm = etransferItemSchema.pick({
  account_holder: true,
  email: true,
  is_active: true,
});
