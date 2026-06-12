import { z } from 'zod';

export const bankAccountSchema = z.object({
  id: z.number().optional(),
  created_by: z.number().optional(),
  customer_id: z.number().optional(),
  customer_name: z.string().optional(),
  account_holder: z.string().optional(),
  bank_name: z.string().optional(),
  country_name: z.string().optional(),
  country_code: z.string().nullable().optional(),
  iban: z.string().optional(),
  transit_number: z.string().optional(),
  institution_number: z.string().optional(),
  account_number: z.string().optional(),
  account_type: z.string().optional(),
  bank_identifier_code: z.string().optional(),
  aba_number: z.string().optional(),
  cc_code_usd: z.string().optional(),
  qr_code_path: z.record(z.any()).optional(),
  card_number: z.string().optional(),
  created_at: z.string().date().optional(),
  updated_at: z.string().date().optional(),
});
