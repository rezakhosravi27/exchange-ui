import z from 'zod';
import { etransferItemSchema } from './etransferItem.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const etransferListSchema = z.object({
  data: z.array(etransferItemSchema),
  pagination: PaginationSchema,
});
