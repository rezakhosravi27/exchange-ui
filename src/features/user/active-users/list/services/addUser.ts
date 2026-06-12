import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AddUserParamsType } from '../types/addUserParams.type';
import type { UserListResponseType } from '../../../shared/types/userListResponse.type';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const CREATE_USER_KEY = 'create_user_key';

const createUserFetcher = async (
  params: AddUserParamsType,
): Promise<UserListResponseType> => {
  const response = await apiClient.post<UserListResponseType>(
    API_ENDPOINTS.USERS,
    params,
  );
  return response.data;
};

export const useCreateUser = (
  options?: UseMutationOptions<
    UserListResponseType,
    AxiosError,
    AddUserParamsType
  >,
) => {
  return useMutation<UserListResponseType, AxiosError, AddUserParamsType>({
    mutationFn: createUserFetcher,
    mutationKey: [CREATE_USER_KEY],
    ...options,
  });
};
