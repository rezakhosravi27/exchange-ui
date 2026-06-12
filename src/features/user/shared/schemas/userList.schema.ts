import z from 'zod';
import { userAPISchema } from './userAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const userListSchema = z.object({
  data: z.array(userAPISchema),
  pagination: PaginationSchema,
});
