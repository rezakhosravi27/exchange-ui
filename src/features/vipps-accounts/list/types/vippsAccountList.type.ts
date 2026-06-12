import type zod from 'zod';
import type { vippsAccountListSchema } from '../schema/vippsAccountList.schema';

export type VippsAccountListType = zod.infer<typeof vippsAccountListSchema>;

