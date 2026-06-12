import type { costumerEditSchema } from '../schemas/costumerEdit.schema';
import type z from 'zod';

export type CostumerEditRequestType = z.infer<typeof costumerEditSchema> & {
  id: number;
};
