import type { costumerEditResponseSchema } from '../schemas/costumerEditResponse.schema';
import type z from 'zod';

export type CostumerEditResponseType = z.infer<
  typeof costumerEditResponseSchema
>;
