import type z from 'zod';
import type { exportTradeTransactionsResultSchema } from '../schema/exportTradeTransactionsResult.schema';

export type ExportTradeTransactionsResultType = z.infer<
  typeof exportTradeTransactionsResultSchema
>;
