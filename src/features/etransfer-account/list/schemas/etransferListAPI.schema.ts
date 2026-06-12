import z from 'zod';
import { etransferItemSchemaAPI } from './etransferItemAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const etransferListAPISchema = z.object({
  data: z.array(etransferItemSchemaAPI),
  pagination: PaginationSchema,
});
