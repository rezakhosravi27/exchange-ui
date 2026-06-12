import z from 'zod';
import { activityLogSchema } from './activityLog.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const activityLogListSchema = z.object({
  data: z.array(activityLogSchema),
  pagination: PaginationSchema,
});
