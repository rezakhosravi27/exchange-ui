import type z from 'zod';
import type { etransferItemSchemaAPI } from '../schemas/etransferItemAPI.schema';

export type EtransferItemAPIType = z.infer<typeof etransferItemSchemaAPI>;
