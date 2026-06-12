import type z from 'zod';
import type { zelleCreateResponse } from '../schemas/zelleCreateResponse.schema';

export type ZelleCreateResponseType = z.infer<typeof zelleCreateResponse>;
