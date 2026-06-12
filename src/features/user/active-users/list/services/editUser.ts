import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { EditUserParamsType } from '../types/editUserParams.type';
import type { EditUserResponseType } from '../types/editUserResponse.type';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EDIT_USER_KEY = 'edit_user_key';

const editUserFetcher = async (
  params: EditUserParamsType,
): Promise<EditUserResponseType> => {
  const url = `${API_ENDPOINTS.USERS}/${params.id}`;
  const response = await apiClient.put<EditUserResponseType>(url, params);
  return response.data;
};

export const useEditUser = (
  options?: UseMutationOptions<
    EditUserResponseType,
    AxiosError,
    EditUserParamsType
  >,
) => {
  return useMutation<EditUserResponseType, AxiosError, EditUserParamsType>({
    mutationFn: editUserFetcher,
    mutationKey: [EDIT_USER_KEY],
    ...options,
  });
};
