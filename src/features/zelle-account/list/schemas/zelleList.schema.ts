import z from 'zod';
import { zelleItemSchema } from './zelleItem.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const zelleListSchema = z.object({
  data: z.array(zelleItemSchema),
  pagination: PaginationSchema,
});
