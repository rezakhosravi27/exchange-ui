import z from 'zod';
import { OLD_ACCOUNTABLE_TYPES } from '../constants/AccountableTypes';
import {
  accountSnapshotFormSchema,
  customerSnapshotFormSchema,
} from './createOldTradeTransactionForm.schema';

const directionSchema = z.union([z.literal(1), z.literal(2)], {
  errorMap: () => ({ message: 'Direction must be either 1 or 2.' }),
});

export const oldAccountableTypeSchema = z.enum(OLD_ACCOUNTABLE_TYPES, {
  errorMap: () => ({ message: 'Accountable type is required.' }),
});

const numericString = z
  .string({
    required_error: 'Value is required.',
    invalid_type_error: 'Value must be a numeric string.',
  })
  .refine((val) => /^\d+(\.\d+)?$/.test(val), {
    message: 'Value must contain only numbers.',
  });

export const oldAccountSnapshotSchema = accountSnapshotFormSchema
  .extend({
    type: z.string().optional(),
  })
  .passthrough();

export const oldCustomerSnapshotSchema =
  customerSnapshotFormSchema.passthrough();

export const createOldTradeTransactionSchema = z.object({
  direction: directionSchema,
  currency: z.number(),
  amount: numericString,
  rate_irt: numericString,
  accountable_type: oldAccountableTypeSchema,
  accountable_id: z.number().optional(),
  happened_at: z.string(),
  clearing_date: z.string(),
  status: z.string().optional(),
  notes: z.string().optional(),
  account_type: oldAccountableTypeSchema,
  account_id: z.number().optional(),
  account_snapshot: oldAccountSnapshotSchema,
  customer_snapshot: oldCustomerSnapshotSchema,
  customer: z.number().optional(),
});

export type OldAccountableType = z.infer<typeof oldAccountableTypeSchema>;
