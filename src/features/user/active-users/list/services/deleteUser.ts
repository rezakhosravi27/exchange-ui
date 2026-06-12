import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const DELETE_USER_KEY = 'delete_user_key';

const deleteUserFetcher = async (id: number): Promise<string> => {
  const url = `${API_ENDPOINTS.USERS}/${id}`;
  const response = await apiClient.delete<string>(url);
  return response.data;
};

export const useDeleteUser = (
  options?: UseMutationOptions<string, AxiosError, number>,
) => {
  return useMutation({
    mutationFn: deleteUserFetcher,
    mutationKey: [DELETE_USER_KEY],
    ...options,
  });
};
