import type zod from 'zod';
import type { bankAccountAPISchema } from '../schema/bankAccountAPI.schema';

export type BankAccountAPIType = zod.infer<typeof bankAccountAPISchema>;

