import type { costumerAddSchema } from '../schemas/costumerAdd.schema';
import type z from 'zod';

export type CostumerRequestType = z.infer<typeof costumerAddSchema>;
