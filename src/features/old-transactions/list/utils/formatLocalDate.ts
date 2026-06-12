import { format } from 'date-fns';

export function formatDateForAPI(date: Date | undefined) {
  if (!date) return undefined;
  return format(date, 'yyyy-MM-dd');
}

