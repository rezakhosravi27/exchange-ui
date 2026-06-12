import type { z } from 'zod';
import type { bankEditFormSchema } from '../schema/bankEditForm.schema';

export type BankEditFormType = z.infer<typeof bankEditFormSchema>;
