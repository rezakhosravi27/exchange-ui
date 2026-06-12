import z from 'zod';

export const costumerEditSchema = z.object({
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  mobile_number: z.string().optional(),
  email: z.string().email('Invalid email address').optional(),
  birth_date: z
    .date({ required_error: 'A date of birth is required.' })
    .optional(),
  national_code: z.string().optional(),
});
