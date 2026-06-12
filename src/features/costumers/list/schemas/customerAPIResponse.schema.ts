import z from 'zod';
import { costumerAPISchema } from './costumerAPI.schema';

export const costumerAPIResponseSchema = z.object({
  message: z.string(),
  data: costumerAPISchema,
});
