import type z from 'zod';
import type { etransferCreateFormSchema } from '../schemas/etransferCreateForm.schema';

export type EtransferCreateFormType = z.infer<typeof etransferCreateFormSchema>;
