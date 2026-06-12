import z from 'zod';

export const createBankAccountSchema = z.object({
  customer_id: z.coerce
    .number()
    .int()
    .positive('شناسه مشتری الزامی است')
    .optional(),
  account_holder: z.string().min(1, 'نام صاحب حساب الزامی است').optional(),
  bank_name: z.string().min(1, 'نام بانک الزامی است').optional(),
  country_name: z.string().min(1, 'نام کشور الزامی است').optional(),
  iban: z.string().min(1, 'شماره IBAN الزامی است').optional(),
  transit_number: z.string().min(1, 'شماره ترانزیت الزامی است').optional(),
  institution_number: z.string().min(1, 'شماره مؤسسه الزامی است').optional(),
  account_number: z.string().min(1, 'شماره حساب الزامی است').optional(),
  account_type: z.string().min(1, 'نوع حساب الزامی است').optional(),
  bank_identifier_code: z
    .string()
    .min(1, 'کد شناسایی بانک الزامی است')
    .optional(),
  aba_number: z.string().min(1, 'شماره ABA الزامی است').optional(),
  cc_code_usd: z.string().min(1, 'کد CC USD الزامی است').optional(),
  card_number: z.string().min(1, 'شماره کارت الزامی است').optional(),
});
