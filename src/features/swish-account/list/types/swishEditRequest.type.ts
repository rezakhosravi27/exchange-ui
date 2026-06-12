import type z from 'zod';
import type { swishEditRequestSchema } from '../schemas/swishEditRequest.schema';

export type SwishEditRequestType = z.infer<typeof swishEditRequestSchema>;
