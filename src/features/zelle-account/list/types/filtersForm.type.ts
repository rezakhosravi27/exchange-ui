import type z from 'zod';
import type { filtersFormSchema } from '../schemas/filtersForm.schema';

export type FiltersFormType = z.infer<typeof filtersFormSchema>;
export type ZelleFiltersFormType = FiltersFormType;
