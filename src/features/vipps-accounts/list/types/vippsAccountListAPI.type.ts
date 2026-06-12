import type zod from 'zod';
import type { vippsAccountListAPISchema } from '../schema/vippsAccountListAPI.schema';

export type VippsAccountListAPIType = zod.infer<
  typeof vippsAccountListAPISchema
>;

