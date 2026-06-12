import { mapActivityLogAPIToActivityModel } from './activityLog.model';
import type { ActivityLogListType } from '../types/activityLogList.type';
import type { ActivityLogListAPIType } from '../types/activityLogListAPI.type';

export const mapActivityLogListAPIToActivityLogListModel = (
  activityLogListAPI: ActivityLogListAPIType,
): ActivityLogListType => {
  return {
    ...activityLogListAPI,
    data: activityLogListAPI.data.map((item) =>
      mapActivityLogAPIToActivityModel(item),
    ),
  };
};
