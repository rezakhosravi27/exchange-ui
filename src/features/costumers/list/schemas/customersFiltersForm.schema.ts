import { z } from 'zod';

export const customersFiltersFormSchema = z.object({
  from_date: z.date().optional(),
  to_date: z.date().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  email: z.string().optional(),
  id_number: z.string().optional(),
  mobile_number: z.string().optional(),
});

export type CustomersFiltersFormValues = z.infer<typeof customersFiltersFormSchema>;
