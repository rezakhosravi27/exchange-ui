import type z from 'zod';
import type { zelleEditRequestSchema } from '../schemas/zelleEditRequest.schema';

export type ZelleEditRequestType = z.infer<typeof zelleEditRequestSchema>;
