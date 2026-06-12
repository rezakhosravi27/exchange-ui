import type z from 'zod';
import type { swishListSchema } from '../schemas/swishList.schema';

export type SwishListType = z.infer<typeof swishListSchema>;
