import type z from 'zod';
import type { editUserResponseSchema } from '../schemas/editUserResponse.schema';

export type EditUserResponseType = z.infer<typeof editUserResponseSchema>;
