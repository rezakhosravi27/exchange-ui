import { useQuery } from '@tanstack/react-query';
import { mapActivityLogListAPIToActivityLogListModel } from '../models/activityLogList.model';
import type { ActivityLogListAPIType } from '../types/activityLogListAPI.type';
import type { PaginationState } from '@tanstack/react-table';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const ACTIVITY_LOGS_KEY = 'activity_logs';

const activityLogsFetcher = async (pagination: PaginationState) => {
  const url = `${API_ENDPOINTS.ACTIVITY_LOG}?page=${pagination.pageIndex + 1}&perPage=${pagination.pageSize}`;
  const response = await apiClient.get<ActivityLogListAPIType>(url);
  return response.data;
};

export const useGetActivityLogs = (pagination: PaginationState) => {
  return useQuery({
    queryKey: [ACTIVITY_LOGS_KEY, pagination.pageIndex, pagination.pageSize],
    queryFn: () => activityLogsFetcher(pagination),
    select: (data) => {
      return mapActivityLogListAPIToActivityLogListModel(data);
    },
  });
};
