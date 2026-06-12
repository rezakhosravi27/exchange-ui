import z from 'zod';

export const swishItemSchema = z.object({
  id: z.number(),
  created_by: z.number(),
  customer_id: z.number(),
  customer_name: z.string(),
  account_holder: z.string(),
  phone_number: z.string(),
  mobile_number: z.string().optional(),
  id_number: z.string().optional(),
  is_active: z.boolean(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

export type SwishItemSchema = typeof swishItemSchema;
