import type z from 'zod';
import type { swishItemSchemaAPI } from '../schemas/swishItemAPI.schema';

export type SwishItemAPIType = z.infer<typeof swishItemSchemaAPI>;
