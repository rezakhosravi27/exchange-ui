import type z from 'zod';
import type { zelleListAPISchema } from '../schemas/zelleListAPI.schema';

export type ZelleListAPIType = z.infer<typeof zelleListAPISchema>;
