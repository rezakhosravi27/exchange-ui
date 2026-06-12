import type z from 'zod';
import type { zelleEditForm } from '../schemas/zelleEditForm.schema';

export type ZelleEditFormType = z.infer<typeof zelleEditForm>;
