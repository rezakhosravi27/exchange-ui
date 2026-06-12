import type { ZodSchema } from 'zod';

export function validateResponse<T>(
  data: unknown,
  schema: ZodSchema<T>,
): T {
  const result = schema.safeParse(data);

  if (!result.success) {
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.error('❌ Invalid API response:', result.error);
      alert('⚠️ Invalid API response. Check console for details.');
    }
    throw new Error('Invalid API response.');
  }

  return result.data;
}
