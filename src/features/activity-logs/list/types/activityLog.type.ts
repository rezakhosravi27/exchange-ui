import type zod from 'zod';
import type { activityLogSchema } from '../schema/activityLog.schema';

export type ActivityLogType = zod.infer<typeof activityLogSchema>;
