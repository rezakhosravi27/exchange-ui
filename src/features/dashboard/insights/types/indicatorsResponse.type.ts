import type z from 'zod';
import type { indicatorsResponseSchema } from '../schema/indicatorsResponse.schema';

export type IndicatorsResponseType = z.infer<typeof indicatorsResponseSchema>;
