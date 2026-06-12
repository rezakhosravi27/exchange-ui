import z from 'zod';
import { paypalItemAPISchema } from './paypalItemAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const paypalListAPIResponseSchema = z.object({
  data: z.array(paypalItemAPISchema),
  pagination: PaginationSchema,
});
