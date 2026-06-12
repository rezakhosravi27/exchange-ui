import type z from 'zod';
import type { etransferEditRequestSchema } from '../schemas/etransferEditRequest.schema';

export type EtransferEditRequestType = z.infer<typeof etransferEditRequestSchema>;
