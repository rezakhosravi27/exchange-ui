import { paypalItemAPISchema } from './paypalItemAPI.schema';

export const paypalEditRequestSchema = paypalItemAPISchema.pick({
  customer_id: true,
  email: true,
  account_holder: true,
  is_active: true,
  id: true,
});
