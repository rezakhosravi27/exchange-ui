import type { z } from 'zod';
import type { bankEditResponseSchema } from '../schema/bankEditResponse.schema';

export type BankEditResponseType = z.infer<typeof bankEditResponseSchema>;
