import { formatDateForAPI } from './formatLocalDate';

export function buildQueryString(params: Record<string, unknown>) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (value instanceof Date) {
        const formatted = formatDateForAPI(value);
        if (formatted) {
          searchParams.append(key, formatted);
        }
      } else {
        searchParams.append(key, String(value));
      }
    }
  });

  return searchParams.toString();
}

