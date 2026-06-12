import type z from 'zod';
import type { paypalListAPIResponseSchema } from '../schemas/paypalListAPIResponse.schema';

export type PaypalListAPIResponseType = z.infer<
  typeof paypalListAPIResponseSchema
>;
