import type z from 'zod';
import type { costumerListAPISchema } from '../schemas/costumerListAPI.schema';

export type CostumerListAPIType = z.infer<typeof costumerListAPISchema>;
