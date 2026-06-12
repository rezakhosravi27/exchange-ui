import z from 'zod';
import { activityLogAPISchema } from './activityLogAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const activityLogListAPISchema = z.object({
  data: z.array(activityLogAPISchema),
  pagination: PaginationSchema,
});
