import { paypalItemAPISchema } from './paypalItemAPI.schema';

export const paypalCreateFormSchema = paypalItemAPISchema.pick({
  customer_id: true,
  account_holder: true,
  email: true,
  is_active: true,
});
