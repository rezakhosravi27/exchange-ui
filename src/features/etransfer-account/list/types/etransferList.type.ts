import type z from 'zod';
import type { etransferListSchema } from '../schemas/etransferList.schema';

export type EtransferListType = z.infer<typeof etransferListSchema>;
