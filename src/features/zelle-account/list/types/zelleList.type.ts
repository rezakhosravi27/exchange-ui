import type z from 'zod';
import type { zelleListSchema } from '../schemas/zelleList.schema';

export type ZelleListType = z.infer<typeof zelleListSchema>;
