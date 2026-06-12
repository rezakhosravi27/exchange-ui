import type z from 'zod';
import type { userListSchema } from '../schemas/userList.schema';

export type UserListType = z.infer<typeof userListSchema>;
