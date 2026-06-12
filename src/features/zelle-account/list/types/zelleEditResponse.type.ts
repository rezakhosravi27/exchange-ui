import type z from 'zod';
import type { zelleEditResponseSchema } from '../schemas/zelleEditResponseSchema';

export type ZelleEditResponseType = z.infer<typeof zelleEditResponseSchema>;
