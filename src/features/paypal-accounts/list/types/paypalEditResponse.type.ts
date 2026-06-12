import type z from 'zod';
import type { paypalEditResponseSchema } from '../schemas/paypalEditResponse.schema';

export type PaypalEditResponseType = z.infer<typeof paypalEditResponseSchema>;
