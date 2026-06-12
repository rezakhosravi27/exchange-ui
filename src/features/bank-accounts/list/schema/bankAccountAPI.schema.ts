import z from 'zod';

// Keep fields flexible; only id is required for row keys
export const bankAccountAPISchema = z.object({
  id: z.number(),
  customer_id: z.number().optional(),
  customer_name: z.string().optional(),
  mobile_number: z.string().optional(),
  id_number: z.string().optional(),
  account_number: z.string().optional(),
  card_number: z.string().optional(),
  iban: z.string().optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

