import type z from 'zod';
import type { createOldTradeTransactionFormSchema } from '../schema/createOldTradeTransactionForm.schema';

export type CreateOldTradeTransactionFormType = z.infer<
  typeof createOldTradeTransactionFormSchema
>;

