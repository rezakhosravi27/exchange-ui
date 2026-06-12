import type zod from 'zod';
import type { loginRequestSchema } from '../schemas/loginRequest.schema';

export type LoginRequestType = zod.infer<typeof loginRequestSchema>;
