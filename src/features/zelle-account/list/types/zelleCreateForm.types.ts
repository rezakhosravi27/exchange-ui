import type z from 'zod';
import type { zelleCreateFormSchema } from '../schemas/zelleCreateForm.schema';

export type zelleCreateFormType = z.infer<typeof zelleCreateFormSchema>;
