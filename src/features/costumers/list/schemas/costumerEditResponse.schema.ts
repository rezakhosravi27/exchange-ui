import z from 'zod';
import { costumerEditAPISchema } from './costumerEditAPI.schema';

export const costumerEditResponseSchema = z.object({
  message: z.string(),
  data: costumerEditAPISchema,
});
