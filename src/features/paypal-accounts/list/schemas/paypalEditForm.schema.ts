import { paypalItemAPISchema } from './paypalItemAPI.schema';

export const paypalEditFormSchema = paypalItemAPISchema.pick({
  customer_id: true,
  email: true,
  account_holder: true,
  is_active: true,
});
