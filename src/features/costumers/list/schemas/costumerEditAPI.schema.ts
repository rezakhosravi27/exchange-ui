import z from 'zod';

export const costumerEditAPISchema = z.object({
  id: z.number(),
  first_name: z.string(),
  last_name: z.string(),
  email: z.string().email(),
  mobile_number: z.string(),
  id_type: z.string(),
  id_number: z.string(),
  id_expiry_date: z.string(),
  country_of_issue: z.string(),
  province_of_issue: z.string(),
  birth_date: z.date(),
  address: z.string(),
  postal_code: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});
