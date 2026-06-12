import z from 'zod';

export const vippsAccountAPISchema = z.object({
  id: z.number(),
  created_by: z.number(),
  customer_id: z.number(),
  customer_name: z.string(),
  account_holder: z.string(),
  phone_number: z.string(),
  country_name: z.string(),
  is_active: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
});

