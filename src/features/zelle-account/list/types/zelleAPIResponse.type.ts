import type z from 'zod';
import type { zelleAPIResponseSchema } from '../schemas/zelleAPIResponse.schema';

export type ZelleAPIResponseType = z.infer<typeof zelleAPIResponseSchema>;
