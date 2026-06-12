import type zod from 'zod';
import type { vippsAccountAPISchema } from '../schema/vippsAccountAPI.schema';

export type VippsAccountAPIType = zod.infer<typeof vippsAccountAPISchema>;

