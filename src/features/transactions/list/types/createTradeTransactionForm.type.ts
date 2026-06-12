import type z from 'zod';
import type { createTradeTransactionFormSchema } from '../schema/createTradeTransactionForm.schema';

export type CreateTradeTransactionFormType = z.infer<
  typeof createTradeTransactionFormSchema
>;
