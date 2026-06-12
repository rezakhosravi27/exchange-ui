/* eslint-disable @typescript-eslint/naming-convention */
// src/shared/errors/handleError.ts
import { toast } from 'sonner';
import { AppError } from './AppError';

interface HandleErrorOptions<FormValues = any> {
  setError?: (field: keyof FormValues, error: { message: string }) => void;
  showToast?: boolean; // disable toast if needed
}

export function handleError<FormValues = any>(
  error: unknown,
  options: HandleErrorOptions<FormValues> = {},
) {
  const { setError, showToast = true } = options;

  if (error instanceof AppError) {
    // ✅ Field-level errors (for forms)
    if (setError && error.fieldErrors) {
      Object.entries(error.fieldErrors).forEach(([field, messages]) => {
        messages.forEach((msg) => {
          setError(field as keyof FormValues, { message: msg });
        });
      });
      return; // don’t show toast if field errors exist
    }

    // ✅ General error message
    if (showToast) {
      toast.error(error.message);
    }
  } else {
    if (showToast) {
      toast.error('Unexpected error occurred');
    }
  }
}
