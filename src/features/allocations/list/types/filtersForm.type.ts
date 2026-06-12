import type zod from 'zod';
import type { filtersFormSchema } from '../schema/filtersForm.schema';

export type FiltersFormType = zod.infer<typeof filtersFormSchema>;
