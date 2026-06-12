import { bankAccountSchema } from './bankAccount.schema';

export const bankEditFormSchema = bankAccountSchema.pick({
  account_holder: true,
  bank_name: true,
  country_name: true,
  iban: true,
  transit_number: true,
  institution_number: true,
  account_number: true,
  account_type: true,
  bank_identifier_code: true,
  aba_number: true,
  cc_code_usd: true,
  card_number: true,
  id: true,
});
