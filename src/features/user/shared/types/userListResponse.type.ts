import type z from 'zod';
import type { userListResponseSchema } from '../schemas/userListResponse.schema';

export type UserListResponseType = z.infer<typeof userListResponseSchema>;
