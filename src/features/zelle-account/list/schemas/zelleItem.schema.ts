import z from 'zod';

export const zelleItemSchema = z.object({
  id: z.number(),
  created_by: z.number(),
  customer_id: z.number(),
  customer_name: z.string(),
  account_holder: z.string(),
  zelle_alis: z.string().email(),
  alias_type: z.string(),
  is_active: z.boolean(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

export type ZelleItemSchema = typeof zelleItemSchema;
