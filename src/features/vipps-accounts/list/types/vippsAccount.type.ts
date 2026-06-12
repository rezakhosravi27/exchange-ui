import type zod from 'zod';
import type { vippsAccountSchema } from '../schema/vippsAccount.schema';

export type VippsAccountType = zod.infer<typeof vippsAccountSchema>;

