import type z from 'zod';
import type { swishEditForm } from '../schemas/swishEditForm.schema';

export type SwishEditFormType = z.infer<typeof swishEditForm>;
