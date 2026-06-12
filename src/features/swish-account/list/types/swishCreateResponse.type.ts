import type z from 'zod';
import type { swishCreateResponse } from '../schemas/swishCreateResponse.schema';

export type SwishCreateResponseType = z.infer<typeof swishCreateResponse>;
