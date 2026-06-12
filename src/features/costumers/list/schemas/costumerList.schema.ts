import z from 'zod';
import { costumerSchema } from './costumer.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const costumerListSchema = z.object({
  data: z.array(costumerSchema),
  pagination: PaginationSchema,
});
