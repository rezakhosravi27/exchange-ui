import type z from 'zod';
import type { zelleItemSchemaAPI } from '../schemas/zelleItemAPI.schema';

export type ZelleItemAPIType = z.infer<typeof zelleItemSchemaAPI>;
