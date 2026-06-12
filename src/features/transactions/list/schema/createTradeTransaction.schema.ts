import z from 'zod';

export const createTradeTransactionSchema = z.object({
  direction: z.coerce.number().int().positive('Direction is required'),
  currency: z.coerce.number().int().positive('Currency is required'),
  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine((value) => /^\d+(\.\d+)?$/.test(value), {
      message: 'Amount must be a numeric value',
    }),
  rate_irt: z
    .string()
    .min(1, 'IRT rate is required')
    .refine((value) => /^\d+(\.\d+)?$/.test(value), {
      message: 'IRT rate must be a numeric value',
    }),
  accountable_type: z.string().min(1, 'Accountable type is required'),
  accountable_id: z.coerce
    .number()
    .int()
    .positive('Accountable ID is required'),
  happened_at: z.string().datetime({
    message: 'Happened at must be an ISO 8601 datetime value',
    offset: true,
  }),
  clearing_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Clearing date must be in YYYY-MM-DD format'),
});

export const createTradeTransactionSchema2 = z.object({
  direction: z.union([z.literal(1), z.literal(2)], {
    errorMap: () => ({ message: 'Direction must be either 1 or 2.' }),
  }),
  currency: z.number({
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
  accountable_type: z.enum(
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
  ),
  accountable_id: z.number({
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
});
