import type z from 'zod';
import type { etransferAPIResponseSchema } from '../schemas/etransferAPIResponse.schema';

export type EtransferAPIResponseType = z.infer<typeof etransferAPIResponseSchema>;
