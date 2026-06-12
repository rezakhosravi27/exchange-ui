import type z from 'zod';
import type { paypalEditRequestSchema } from '../schemas/paypalEditRequest.schema';

export type PaypalEditRequestType = z.infer<typeof paypalEditRequestSchema>;
