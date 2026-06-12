import z from 'zod';
import { swishItemSchemaAPI } from './swishItemAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const swishListAPISchema = z.object({
  data: z.array(swishItemSchemaAPI),
  pagination: PaginationSchema,
});
