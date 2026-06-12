import { useQuery } from '@tanstack/react-query';
import { mapUserAPIToUserModel } from '../../../shared/models/user.model';
import type { UserResponseType } from '@/features/user/shared/types/userResponse.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const USER_KEY = 'user';

const userFetcher = async (id?: number): Promise<UserResponseType> => {
  const url = `${API_ENDPOINTS.USERS}/${id}`;
  const response = await apiClient.get<UserResponseType>(url);
  return response.data;
};

export const useGetUser = ({ id, open }: { id?: number; open?: boolean }) => {
  return useQuery({
    queryKey: [USER_KEY, id],
    queryFn: () => userFetcher(id),
    select: (data) => {
      const mapped = mapUserAPIToUserModel(data.data);
      return mapped;
    },
    enabled: open,
  });
};
