import type z from 'zod';
import type { etransferListAPISchema } from '../schemas/etransferListAPI.schema';

export type EtransferListAPIType = z.infer<typeof etransferListAPISchema>;
