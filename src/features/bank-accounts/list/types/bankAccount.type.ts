import type zod from 'zod';
import type { bankAccountSchema } from '../schema/bankAccount.schema';

export type BankAccountType = zod.infer<typeof bankAccountSchema>;

