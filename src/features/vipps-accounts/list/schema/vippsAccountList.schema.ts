import z from 'zod';
import { vippsAccountSchema } from './vippsAccount.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const vippsAccountListSchema = z.object({
  data: z.array(vippsAccountSchema),
  pagination: PaginationSchema,
});

