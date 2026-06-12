import type z from 'zod';
import type { paypalCreateResponseSchema } from '../schemas/paypalCreateResponse.schema';

export type PaypalCreateResponseType = z.infer<
  typeof paypalCreateResponseSchema
>;
