import z from 'zod';
import { costumerAPISchema } from './costumerAPI.schema';

export const costumerResponseSchema = z.object({
  message: z.string(),
  data: costumerAPISchema
});
