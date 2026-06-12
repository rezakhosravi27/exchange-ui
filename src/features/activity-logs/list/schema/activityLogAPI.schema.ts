import z from 'zod';

export const activityLogAPISchema = z.object({
  id: z.number(),
  event: z.string(),
  log_name: z.string(),
  description: z.string(),
  subject: z.string().nullable(),
  causer: z.string(),
  timestamp: z.string(),
});
