import type z from 'zod';
import type { addUserSchema } from '../schemas/addUser.schema';

export type AddUserType = z.infer<typeof addUserSchema>;
