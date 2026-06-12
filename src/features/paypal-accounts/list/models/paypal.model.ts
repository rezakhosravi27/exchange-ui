import type { paypalItemAPISchema } from '../schemas/paypalItemAPI.schema';
import type { PaypalType } from '../types/paypal.type';
import type z from 'zod';

export const mapPaypalAPIToPaypalModel = (
  paypalAPI: z.infer<typeof paypalItemAPISchema>,
): PaypalType => ({
  id: paypalAPI.id,
  account_holder: paypalAPI.account_holder,
  customer_name: paypalAPI.customer_name,
  customer_id: paypalAPI.customer_id,
  email: paypalAPI.email,
  created_by: paypalAPI.created_by,
  is_active: paypalAPI.is_active,
  created_at: paypalAPI.created_at,
  updated_at: paypalAPI.updated_at,
});
