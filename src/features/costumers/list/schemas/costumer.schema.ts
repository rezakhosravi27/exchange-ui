import z from 'zod';
import { bankAccountSchema } from '@/features/bank-accounts/list/schema/bankAccount.schema';
import { zelleItemSchema } from '@/features/zelle-account/list/schemas/zelleItem.schema';
import { swishItemSchema } from '@/features/swish-account/list/schemas/swishItem.schema';
import { vippsAccountSchema } from '@/features/vipps-accounts/list/schema/vippsAccount.schema';
import { paypalItemSchema } from '@/features/paypal-accounts/list/schemas/paypalItem.schema';

export const costumerSchema = z.object({
  id: z.number(),
  first_name: z.string(),
  last_name: z.string(),
  email: z.string().email(),
  mobile_number: z.string(),
  id_type: z.string(),
  id_number: z.string(),
  id_expiry_date: z.string(),
  country_of_issue: z.string(),
  province_of_issue: z.string(),
  birth_date: z.string(),
  address: z.string(),
  postal_code: z.string(),
  // TODO specify accounts data model
  bank_accounts: z.array(bankAccountSchema),
  zelle_accounts: z.array(zelleItemSchema),
  swish_accounts: z.array(swishItemSchema),
  vipps_accounts: z.array(vippsAccountSchema),
  paypal_accounts: z.array(paypalItemSchema),
  created_at: z.string(),
  updated_at: z.string(),
});
