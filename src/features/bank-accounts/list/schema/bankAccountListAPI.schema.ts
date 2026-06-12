import z from 'zod';
import { bankAccountAPISchema } from './bankAccountAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const bankAccountListAPISchema = z.object({
  data: z.array(bankAccountAPISchema),
  pagination: PaginationSchema,
});

