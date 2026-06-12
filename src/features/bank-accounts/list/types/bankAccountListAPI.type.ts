import type zod from 'zod';
import type { bankAccountListAPISchema } from '../schema/bankAccountListAPI.schema';

export type BankAccountListAPIType = zod.infer<typeof bankAccountListAPISchema>;

