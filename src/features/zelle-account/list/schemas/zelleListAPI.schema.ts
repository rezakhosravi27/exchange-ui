import z from 'zod';
import { zelleItemSchemaAPI } from './zelleItemAPI.schema';
import { PaginationSchema } from '@/shared/schemas/pagination.schema';

export const zelleListAPISchema = z.object({
  data: z.array(zelleItemSchemaAPI),
  pagination: PaginationSchema,
});
