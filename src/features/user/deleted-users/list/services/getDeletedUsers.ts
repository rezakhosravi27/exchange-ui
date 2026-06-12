import { useQuery } from '@tanstack/react-query';
import type { PaginationState } from '@tanstack/react-table';
import type { UserListResponseType } from '@/features/user/shared/types/userListResponse.type';
import { mapUserListResponseToUserListModel } from '@/features/user/shared/models/userList.model';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const DELETED_USERS_KEY = 'deleted_users';

const deletedUsersFetcher = async (
  pagination: PaginationState,
): Promise<UserListResponseType> => {
  const url = `${API_ENDPOINTS.DELETED_USERS}?page=${pagination.pageIndex + 1}&perPage=${pagination.pageSize}`;
  const response = await apiClient.get<UserListResponseType>(url);
  return response.data;
};

export const useGetDeletedUsers = (pagination: PaginationState) => {
  return useQuery({
    queryKey: [DELETED_USERS_KEY, pagination.pageIndex, pagination.pageSize],
    queryFn: () => deletedUsersFetcher(pagination),
    select: (data) => {
      return mapUserListResponseToUserListModel(data);
    },
  });
};
