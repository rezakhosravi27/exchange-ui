import type { ActivityLogType } from '../types/activityLog.type';
import type { ActivityLogAPIType } from '../types/activityLogAPI.type';

export const mapActivityLogAPIToActivityModel = (
  activityLogAPI: ActivityLogAPIType,
): ActivityLogType => {
  return {
    id: activityLogAPI.id,
    event: activityLogAPI.event,
    log_name: activityLogAPI.log_name,
    description: activityLogAPI.description,
    subject: activityLogAPI.subject,
    causer: activityLogAPI.causer,
    timestamp: activityLogAPI.timestamp,
  };
};
