import z from 'zod';

export const etransferItemSchemaAPI = z.object({
  id: z.number(),
  created_by: z.number(),
  customer_id: z.number(),
  customer_name: z.string(),
  account_holder: z.string(),
  email: z.string().email(),
  mobile_number: z.string().optional(),
  id_number: z.string().optional(),
  security_question: z.string().optional(),
  security_answer: z.string().optional(),
  receiving_bank: z.string().optional(),
  is_active: z.boolean(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});
