import type { costumerAddSchema } from '../schemas/costumerAdd.schema';
import type z from 'zod';

export type CostumerAddType = z.infer<typeof costumerAddSchema>;
