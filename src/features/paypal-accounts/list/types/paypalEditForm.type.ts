import type z from 'zod';
import type { paypalEditFormSchema } from '../schemas/paypalEditForm.schema';

export type PaypalEditFormType = z.infer<typeof paypalEditFormSchema>;
