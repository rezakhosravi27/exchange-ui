import type z from 'zod';
import type { swishAPIResponseSchema } from '../schemas/swishAPIResponse.schema';

export type SwishAPIResponseType = z.infer<typeof swishAPIResponseSchema>;
