import z from 'zod';
import { tradeAllocationAPIItemSchema } from './tradeAllocationAPIItem.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const tradeAllocationListAPISchema = z.object({
  data: z.array(tradeAllocationAPIItemSchema),
  pagination: PaginationSchema,
});
