import type zod from 'zod';
import type { activityLogListSchema } from '../schema/activityLogList.schema';

export type ActivityLogListType = zod.infer<typeof activityLogListSchema>;
