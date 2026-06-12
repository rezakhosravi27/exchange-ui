import type z from 'zod';
import type { editUserSchema } from '../schemas/editUser.schema';

export type EditUserType = z.infer<typeof editUserSchema>;
