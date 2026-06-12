import z from 'zod';
import { costumerAPISchema } from './costumerAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const costumerListAPISchema = z.object({
  data: z.array(costumerAPISchema),
  pagination: PaginationSchema,
});
