import type z from 'zod';
import type { etransferEditForm } from '../schemas/etransferEditForm.schema';

export type EtransferEditFormType = z.infer<typeof etransferEditForm>;
