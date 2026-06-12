import type z from 'zod';
import type { filtersFormSchema } from '../schema/filtersForm.schema';

export type OldFiltersFormType = z.infer<typeof filtersFormSchema>;
