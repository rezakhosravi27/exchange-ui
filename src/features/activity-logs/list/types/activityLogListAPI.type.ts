import type zod from 'zod';
import type { activityLogListAPISchema } from '../schema/activityLogListAPI.schema';

export type ActivityLogListAPIType = zod.infer<typeof activityLogListAPISchema>;
