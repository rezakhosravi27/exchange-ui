import z from 'zod';
import { swishItemSchemaAPI } from './swishItemAPI.schema';

export const swishEditRequestSchema = swishItemSchemaAPI.pick({
  account_holder: true,
  phone_number: true,
  is_active: true,
}).extend({
  id: z.number(),
});
