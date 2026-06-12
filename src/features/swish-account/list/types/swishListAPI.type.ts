import type z from 'zod';
import type { swishListAPISchema } from '../schemas/swishListAPI.schema';

export type SwishListAPIType = z.infer<typeof swishListAPISchema>;
