import { format, parseISO } from 'date-fns';

export const formatToLocalDate = (dateString: string | null | undefined) => {
  if (!dateString) return '-';
  try {
    return format(parseISO(dateString), 'PPpp'); // e.g., Oct 14, 2025 at 3:45 PM
  } catch {
    return dateString;
  }
};
