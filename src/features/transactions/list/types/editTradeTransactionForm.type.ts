import type z from 'zod';
import type { editTradeTransactionFormSchema } from '../schema/editTradeTransactionForm.schema';

export type EditTradeTransactionFormType = z.infer<
  typeof editTradeTransactionFormSchema
>;
