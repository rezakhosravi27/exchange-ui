import z from 'zod';
import { bankAccountSchema } from './bankAccount.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const bankAccountListSchema = z.object({
  data: z.array(bankAccountSchema),
  pagination: PaginationSchema,
});

