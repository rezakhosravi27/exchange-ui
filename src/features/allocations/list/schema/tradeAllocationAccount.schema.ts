import z from 'zod';

const AccountSchema = z.object({
  id: z.number(),
  customer_id: z.number(),
  created_by: z.number(),
  account_holder: z.string(),
  bank_name: z.string(),
  country_name: z.string(),
  iban: z.string(),
  transit_number: z.string(),
  institution_number: z.string(),
  account_number: z.string(),
  account_type: z.string(), // could be enum: z.enum(["CHECKING", "SAVINGS"])
  bank_identifier_code: z.string(),
  aba_number: z.string(),
  cc_code_usd: z.string(),
  qr_code_path: z.string().nullable(),
  card_number: z.string(),
  is_active: z.boolean(),
  created_at: z.string().datetime(), // ISO datetime
  updated_at: z.string().datetime(),
});

export const tradeAllocationAccountSchema = z.object({
  type: z.string(), // could be z.literal("BankAccount") if fixed
  id: z.number(),
  account: AccountSchema,
});
