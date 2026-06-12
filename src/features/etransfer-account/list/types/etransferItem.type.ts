import type z from 'zod';
import type { etransferItemSchema } from '../schemas/etransferItem.schema';

export type EtransferItemType = z.infer<typeof etransferItemSchema>;
