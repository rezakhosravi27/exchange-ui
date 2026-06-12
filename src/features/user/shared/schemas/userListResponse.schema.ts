import z from 'zod';
import { userAPISchema } from '../schemas/userAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const userListResponseSchema = z.object({
  data: z.array(userAPISchema),
  pagination: PaginationSchema,
});
