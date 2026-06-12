import z from 'zod';
import { bankAccountSchema } from '@/features/bank-accounts/list/schema/bankAccount.schema';
import { zelleItemSchemaAPI } from '@/features/zelle-account/list/schemas/zelleItemAPI.schema';
import { swishItemSchemaAPI } from '@/features/swish-account/list/schemas/swishItemAPI.schema';
import { vippsAccountAPISchema } from '@/features/vipps-accounts/list/schema/vippsAccountAPI.schema';
import { paypalItemAPISchema } from '@/features/paypal-accounts/list/schemas/paypalItemAPI.schema';
import { etransferItemSchemaAPI } from '@/features/etransfer-account/list/schemas/etransferItemAPI.schema';

export const costumerAPISchema = z.object({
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
  zelle_accounts: z.array(zelleItemSchemaAPI),
  swish_accounts: z.array(swishItemSchemaAPI),
  vipps_accounts: z.array(vippsAccountAPISchema),
  paypal_accounts: z.array(paypalItemAPISchema),
  etransfer_accounts: z.array(etransferItemSchemaAPI),
  created_at: z.string(),
  updated_at: z.string(),
});
