import type z from 'zod';
import type { paypalItemSchema } from '../schemas/paypalItem.schema';

export type PaypalType = z.infer<typeof paypalItemSchema>;
