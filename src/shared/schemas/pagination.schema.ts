import z from 'zod';

export const PaginationSchema = z.object({
  total: z.number(),
  count: z.number(),
  per_page: z.number(),
  current_page: z.number(),
  total_pages: z.number(),
  first_page_url: z.string().url(),
  last_page_url: z.string().url(),
  next_page_url: z.string().url(),
  prev_page_url: z.string().url().nullable(),
});

export type PaginationType = z.infer<typeof PaginationSchema>;
