import { formatDateForAPI } from './formatLocalDate';

export function buildQueryString(params: Record<string, any>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (value instanceof Date) {
        searchParams.append(key, formatDateForAPI(value)!);
      } else {
        searchParams.append(key, String(value));
      }
    }
  });

  return searchParams.toString();
}
