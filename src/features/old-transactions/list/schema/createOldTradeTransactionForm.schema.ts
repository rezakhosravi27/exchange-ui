import z from 'zod';
import { OLD_ACCOUNTABLE_TYPES } from '../constants/AccountableTypes';

export const oldAccountableTypeFormSchema = z.enum(OLD_ACCOUNTABLE_TYPES, {
  errorMap: () => ({ message: 'Accountable type is required.' }),
});

const numericString = (field: string) =>
  z
    .string({
      required_error: `${field} is required.`,
      invalid_type_error: `${field} must be a numeric string.`,
    })
    .refine((val) => /^\d+(\.\d+)?$/.test(val), {
      message: `${field} must contain only numbers.`,
    });

export const customerSnapshotFormSchema = z.object({
  id: z.number().optional(),
  customer_id: z.number().optional(),
  full_name: z.string({ required_error: 'Full name is required.' }).min(1),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  // Treat empty string as undefined, trim, then validate as email
  email: z
    .preprocess((val) => {
      if (typeof val === 'string') {
        const t = val.trim();
        return t.length === 0 ? undefined : t;
      }
      return val;
    }, z.string().email('Enter a valid email.').optional())
    .optional(),
  mobile_number: z.string().optional(),
  mobile: z.string().optional(),
  id_number: z.string().optional(),
  id_type: z.string().optional(),
  address: z.string().optional(),
  postal_code: z.string().optional(),
  country_of_issue: z.string().optional(),
  province_of_issue: z.string().optional(),
  birth_date: z.string().optional(),
});

export const accountSnapshotFormSchema = z.object({
  id: z.number().optional(),
  account_holder: z
    .string({ required_error: 'Account holder is required.' })
    .min(1, 'Account holder is required.'),
  // For account snapshot email as well, treat empty as undefined and trim
  email: z
    .preprocess((val) => {
      if (typeof val === 'string') {
        const t = val.trim();
        return t.length === 0 ? undefined : t;
      }
      return val;
    }, z.string().email('Enter a valid email.').optional())
    .optional(),
  phone_number: z.string().optional(),
  mobile_number: z.string().optional(),
  id_number: z.string().optional(),
  bank_name: z.string().optional(),
  card_number: z.string().optional(),
  account_number: z.string().optional(),
  iban: z.string().optional(),
  country_name: z.string().optional(),
  country: z.string().optional(),
  swift_bic: z.string().optional(),
  routing_number: z.string().optional(),
  zelle_alis: z.string().optional(),
  alias_type: z.string().optional(),
  security_question: z.string().optional(),
  security_answer: z.string().optional(),
  receiving_bank: z.string().optional(),
  // Provider-specific optional fields for legacy payloads
  account_id: z.string().optional(),
  verified: z.boolean().optional(),
  swish_number: z.string().optional(),
  vipps_number: z.string().optional(),
  display_name: z.string().optional(),
});

export const createOldTradeTransactionFormSchema = z
  .object({
    direction: z.union([z.literal(1), z.literal(2)], {
      errorMap: () => ({ message: 'Direction must be either 1 or 2.' }),
    }),
    currency: z.coerce.number({
      required_error: 'Currency is required.',
      invalid_type_error: 'Currency must be a number.',
    }),
    amount: numericString('Amount'),
    rate_irt: numericString('Exchange rate'),
    happened_at: z.string({
      required_error: 'Transaction date is required.',
      invalid_type_error: 'Transaction date must be a valid string.',
    }),
    clearing_date: z.string({
      required_error: 'Clearing date is required.',
      invalid_type_error: 'Clearing date must be a valid string.',
    }),
    status: z.string().optional(),
    notes: z.string().optional(),
    account_type: oldAccountableTypeFormSchema,
    account_id: z.coerce.number().int().positive().optional(),
    customer_id: z.coerce.number().int().positive().optional(),
    customer_snapshot: customerSnapshotFormSchema,
    account_snapshot: accountSnapshotFormSchema,
  })
  .superRefine((data, ctx) => {
    const { account_type, account_snapshot } = data;
    const {
      account_holder,
      email,
      phone_number,
      card_number,
      account_number,
      iban,
      zelle_alis,
      alias_type,
      security_question,
      security_answer,
      receiving_bank,
      country_name,
    } = account_snapshot;

    if (!account_holder?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Account holder is required.',
        path: ['account_snapshot', 'account_holder'],
      });
    }

    switch (account_type) {
      case 'BankAccount':
        if (!card_number?.trim() && !account_number?.trim() && !iban?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Provide card number, account number or IBAN.',
            path: ['account_snapshot', 'card_number'],
          });
        }
        if (!account_snapshot.bank_name?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Bank name is required for Bank accounts.',
            path: ['account_snapshot', 'bank_name'],
          });
        }
        break;
      case 'PaypalAccount':
        if (!email?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Email is required for PayPal accounts.',
            path: ['account_snapshot', 'email'],
          });
        }
        if (!account_snapshot.account_id?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Account ID is required for PayPal accounts.',
            path: ['account_snapshot', 'account_id'],
          });
        }
        if (account_snapshot.verified !== true) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Verified is required for PayPal accounts.',
            path: ['account_snapshot', 'verified'],
          });
        }
        break;
      case 'SwishAccount':
        if (!phone_number?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Phone number is required for Swish accounts.',
            path: ['account_snapshot', 'phone_number'],
          });
        }
        break;
      case 'VippsAccount':
        if (!phone_number?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Phone number is required for Vipps accounts.',
            path: ['account_snapshot', 'phone_number'],
          });
        }
        if (!country_name?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Country name is required for Vipps accounts.',
            path: ['account_snapshot', 'country_name'],
          });
        }
        break;
      case 'ZelleAccount':
        if (!zelle_alis?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Alias is required for Zelle accounts.',
            path: ['account_snapshot', 'zelle_alis'],
          });
        }
        if (!alias_type?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Alias type is required for Zelle accounts.',
            path: ['account_snapshot', 'alias_type'],
          });
        }
        break;
      case 'EtransferAccount':
        if (!email?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Email is required for E-Transfer accounts.',
            path: ['account_snapshot', 'email'],
          });
        }
        if (!security_question?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Security question is required.',
            path: ['account_snapshot', 'security_question'],
          });
        }
        if (!security_answer?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Security answer is required.',
            path: ['account_snapshot', 'security_answer'],
          });
        }
        if (!receiving_bank?.trim()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: 'Receiving bank is required.',
            path: ['account_snapshot', 'receiving_bank'],
          });
        }
        break;
      default:
        break;
    }
  });
