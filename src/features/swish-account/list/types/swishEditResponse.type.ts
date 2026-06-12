import type z from 'zod';
import type { swishEditResponseSchema } from '../schemas/swishEditResponseSchema';

export type SwishEditResponseType = z.infer<typeof swishEditResponseSchema>;
