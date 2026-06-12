import type z from 'zod';
import type { swishItemSchema } from '../schemas/swishItem.schema';

export type SwishItemType = z.infer<typeof swishItemSchema>;
