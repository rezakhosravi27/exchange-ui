import type { z } from 'zod';
import type { filtersFormSchema } from '../schema/filtersForm.schema';

export type FiltersFormType = z.infer<typeof filtersFormSchema>;
