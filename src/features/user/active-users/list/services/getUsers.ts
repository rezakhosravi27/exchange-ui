import { useQuery } from '@tanstack/react-query';
import type { PaginationState } from '@tanstack/react-table';
import type { UserListResponseType } from '../../../shared/types/userListResponse.type';
import { mapUserListResponseToUserListModel } from '@/features/user/shared/models/userList.model';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const USERS_KEY = 'users';

const usersFetcher = async (
  pagination: PaginationState,
): Promise<UserListResponseType> => {
  const url = `${API_ENDPOINTS.USERS}?page=${pagination.pageIndex + 1}&perPage=${pagination.pageSize}`;
  const response = await apiClient.get<UserListResponseType>(url);
  return response.data;
};

export const useGetUsers = (pagination: PaginationState) => {
  return useQuery({
    queryKey: [USERS_KEY, pagination.pageIndex, pagination.pageSize],
    queryFn: () => usersFetcher(pagination),
    select: (data) => {
      return mapUserListResponseToUserListModel(data);
    },
  });
};
