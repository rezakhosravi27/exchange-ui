import type zod from 'zod';
import type { userSchema } from '../schemas/user.schema';

export type UserType = zod.infer<typeof userSchema>;
