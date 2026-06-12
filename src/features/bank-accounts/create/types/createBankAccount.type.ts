import type zod from 'zod';
import type { createBankAccountSchema } from '../schemas/createBankAccount.schema';

export type CreateBankAccount = zod.infer<typeof createBankAccountSchema>;

