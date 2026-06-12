import type z from 'zod';
import type { zelleItemSchema } from '../schemas/zelleItem.schema';

export type ZelleItemType = z.infer<typeof zelleItemSchema>;
