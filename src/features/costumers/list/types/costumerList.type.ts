import type z from 'zod';
import type { costumerListSchema } from '../schemas/costumerList.schema';

export type CostumerListType = z.infer<typeof costumerListSchema>;
