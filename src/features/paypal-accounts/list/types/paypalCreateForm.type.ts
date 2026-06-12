import type z from 'zod';
import type { paypalCreateFormSchema } from '../schemas/paypalCreateForm.schema';

export type PaypalCreateFormType = z.infer<typeof paypalCreateFormSchema>;
