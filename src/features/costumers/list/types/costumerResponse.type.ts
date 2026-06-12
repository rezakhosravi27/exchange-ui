import type { costumerResponseSchema } from '../schemas/costumerResponse.schema';
import type z from 'zod';

export type CostumerResponseType = z.infer<typeof costumerResponseSchema>;
