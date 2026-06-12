import z from 'zod';
import { tradeAllocationItemSchema } from './tradeAllocationItem.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const tradeAllocationListSchema = z.object({
  data: z.array(tradeAllocationItemSchema),
  pagination: PaginationSchema,
});
