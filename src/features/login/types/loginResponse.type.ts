import type zod from 'zod';
import type { loginResponseSchema } from '../schemas/loginResponse.schema';

export type LoginResponseType = zod.infer<typeof loginResponseSchema>;
