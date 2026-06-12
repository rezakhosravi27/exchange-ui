import z from 'zod';
import { vippsAccountAPISchema } from './vippsAccountAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const vippsAccountListAPISchema = z.object({
  data: z.array(vippsAccountAPISchema),
  pagination: PaginationSchema,
});

