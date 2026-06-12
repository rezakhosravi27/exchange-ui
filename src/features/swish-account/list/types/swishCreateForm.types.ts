import type z from 'zod';
import type { swishCreateFormSchema } from '../schemas/swishCreateForm.schema';

export type SwishCreateFormType = z.infer<typeof swishCreateFormSchema>;
