import type z from 'zod';
import type { costumerAPISchema } from '../schemas/costumerAPI.schema';

export type CostumerAPIType = z.infer<typeof costumerAPISchema>;
