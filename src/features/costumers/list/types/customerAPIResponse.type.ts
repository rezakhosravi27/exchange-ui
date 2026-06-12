import type z from 'zod';
import type { costumerAPIResponseSchema } from '../schemas/customerAPIResponse.schema';

export type CostumerAPIResponseType = z.infer<typeof costumerAPIResponseSchema>;
