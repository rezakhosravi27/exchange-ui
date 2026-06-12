import z from 'zod';

export const OldPaginationSchema = z.object({
  total: z.number(),
  count: z.number(),
  per_page: z.number(),
  current_page: z.number(),
  total_pages: z.number(),
  first_page_url: z.string().url().nullable(),
  last_page_url: z.string().url().nullable(),
  next_page_url: z.string().url().nullable(),
  prev_page_url: z.string().url().nullable(),
});

