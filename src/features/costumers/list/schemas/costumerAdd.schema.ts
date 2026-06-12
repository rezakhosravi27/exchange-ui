import z from 'zod';

const optionalString = z.string().optional();
const optionalDate = z.date().optional();
const optionalEmail = z
  .string()
  .email('Invalid email address')
  .or(z.literal(''))
  .optional();

export const costumerAddSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),

  mobile_number: z.string().min(1, 'Mobile number is required'),

  email: optionalEmail,

  id_type: optionalString,
  id_expiry_date: optionalDate,
  id_number: optionalString,

  birth_date: optionalDate,

  country_of_issue: optionalString,
  province_of_issue: optionalString,
  address: optionalString,
  postal_code: optionalString,
});
