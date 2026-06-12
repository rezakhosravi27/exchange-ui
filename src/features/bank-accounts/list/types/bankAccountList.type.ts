import type zod from 'zod';
import type { bankAccountListSchema } from '../schema/bankAccountList.schema';

export type BankAccountListType = zod.infer<typeof bankAccountListSchema>;

