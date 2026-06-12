import type z from 'zod';
import type { costumerSchema } from '../schemas/costumer.schema';

export type CostumerType = z.infer<typeof costumerSchema>;
