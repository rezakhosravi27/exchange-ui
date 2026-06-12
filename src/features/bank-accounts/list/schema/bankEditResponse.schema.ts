import z from 'zod';
import { bankAccountSchema } from './bankAccount.schema';

export const bankEditResponseSchema = z.object({
  message: z.string(),
  data: bankAccountSchema,
});
