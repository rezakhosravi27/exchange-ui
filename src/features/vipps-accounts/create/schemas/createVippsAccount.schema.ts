import z from 'zod';

export const createVippsAccountSchema = z.object({
  account_holder: z.string().min(1, 'Account holder is required'),
  phone_number: z.string().min(5, 'Phone number is required'),
  customer_id: z.coerce.number().int().positive('Customer ID is required'),
  country_name: z.string().min(1, 'Country is required'),
  is_active: z.boolean(),
});
