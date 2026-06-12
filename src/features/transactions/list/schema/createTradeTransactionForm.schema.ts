import z from 'zod';

export const accountableTypeSchema = z.enum(
  [
    'PaypalAccount',
    'BankAccount',
    'SwishAccount',
    'VippsAccount',
    'ZelleAccount',
    'EtransferAccount',
  ],
  {
    errorMap: () => ({ message: 'Accountable type is required.' }),
  },
);

export const createTradeTransactionFormSchema = z.object({
  direction: z.union([z.literal(1), z.literal(2)], {
    errorMap: () => ({ message: 'Direction must be either 1 or 2.' }),
  }),
  currency: z.coerce.number({
    required_error: 'Currency is required.',
    invalid_type_error: 'Currency must be a number.',
  }),
  amount: z
    .string({
      required_error: 'Amount is required.',
      invalid_type_error: 'Amount must be a numeric string.',
    })
    .refine((val) => /^\d+(\.\d+)?$/.test(val), {
      message: 'Amount must contain only numbers.',
    }),
  rate_irt: z
    .string({
      required_error: 'Exchange rate is required.',
      invalid_type_error: 'Exchange rate must be a numeric string.',
    })
    .refine((val) => /^\d+(\.\d+)?$/.test(val), {
      message: 'Exchange rate must contain only numbers.',
    }),
  accountable_type: accountableTypeSchema,
  accountable_id: z.coerce.number({
    required_error: 'Accountable ID is required.',
    invalid_type_error: 'Accountable ID must be a number.',
  }),
  happened_at: z.string({
    required_error: 'Transaction date is required.',
    invalid_type_error: 'Transaction date must be a valid string.',
  }),
  clearing_date: z.string({
    required_error: 'Clearing date is required.',
    invalid_type_error: 'Clearing date must be a valid string.',
  }),
  customer: z.number({ required_error: 'Customer is required.' }),
  account: z.string({ required_error: 'Customer is required.' }),
  is_urgent: z.boolean(),
});
