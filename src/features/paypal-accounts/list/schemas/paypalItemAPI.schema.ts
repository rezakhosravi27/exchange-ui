import z from 'zod';

export const paypalItemAPISchema = z.object({
  id: z.number(),
  created_by: z.number(),
  customer_id: z.number(),
  customer_name: z.string(),
  account_holder: z.string(),
  email: z.string().email(),
  is_active: z.boolean(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});
