import z from 'zod';
import { swishItemSchema } from './swishItem.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const swishListSchema = z.object({
  data: z.array(swishItemSchema),
  pagination: PaginationSchema,
});
