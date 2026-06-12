// src/shared/errors/AppError.ts
export interface AppErrorPayload {
  message: string;
  status: number;
  code?: string;
  fieldErrors?: Record<string, Array<string>>;
}

export class AppError extends Error {
  status: number;
  code?: string;
  fieldErrors?: Record<string, Array<string>>;

  constructor(payload: AppErrorPayload) {
    super(payload.message);
    this.name = 'AppError';
    this.status = payload.status;
    this.code = payload.code;
    this.fieldErrors = payload.fieldErrors;
  }
}
