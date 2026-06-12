import z from 'zod';

export const etransferItemSchema = z.object({
  id: z.number(),
  created_by: z.number(),
  customer_id: z.number(),
  customer_name: z.string(),
  account_holder: z.string(),
  email: z.string().email(),
  mobile_number: z.string().optional(),
  id_number: z.string().optional(),
  is_active: z.boolean(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

export type EtransferItemSchema = typeof etransferItemSchema;
