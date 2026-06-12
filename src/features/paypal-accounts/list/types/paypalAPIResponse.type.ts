import type z from 'zod';
import type { paypalAPIResponseSchema } from '../schemas/paypalAPIResponse.schema';

export type PaypalAPIResponseType = z.infer<typeof paypalAPIResponseSchema>;
