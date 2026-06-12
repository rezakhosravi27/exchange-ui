import type zod from 'zod';
import type { createVippsAccountSchema } from '../schemas/createVippsAccount.schema';

export type CreateVippsAccount = zod.infer<typeof createVippsAccountSchema>;

