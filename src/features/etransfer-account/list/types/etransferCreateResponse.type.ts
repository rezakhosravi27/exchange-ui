import type z from 'zod';
import type { etransferCreateResponse } from '../schemas/etransferCreateResponse.schema';

export type EtransferCreateResponseType = z.infer<typeof etransferCreateResponse>;
