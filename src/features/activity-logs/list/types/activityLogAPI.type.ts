import type zod from 'zod';
import type { activityLogAPISchema } from '../schema/activityLogAPI.schema';

export type ActivityLogAPIType = zod.infer<typeof activityLogAPISchema>;
