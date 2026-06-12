import type z from 'zod';
import type { etransferEditResponseSchema } from '../schemas/etransferEditResponseSchema';

export type EtransferEditResponseType = z.infer<typeof etransferEditResponseSchema>;
