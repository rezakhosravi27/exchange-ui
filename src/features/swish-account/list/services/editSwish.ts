import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { SwishEditRequestType } from '../types/swishEditRequest.type';
import type { SwishEditResponseType } from '../types/swishEditResponse.type';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EDIT_SWISH_ACCOUNT_KEY = 'edit_swish_account';

const editFetcher = async (
  params: SwishEditRequestType,
): Promise<SwishEditResponseType> => {
  const url = `${API_ENDPOINTS.SWISH_ACCOUNTS}/${params.id}`;
  const response = await apiClient.put<SwishEditResponseType>(url, params);
  return response.data;
};

export const useEditSwishAccount = (
  options?: UseMutationOptions<
    SwishEditResponseType,
    AxiosError,
    SwishEditRequestType
  >,
) => {
  return useMutation<SwishEditResponseType, AxiosError, SwishEditRequestType>({
    mutationFn: editFetcher,
    mutationKey: [EDIT_SWISH_ACCOUNT_KEY],
    ...options,
  });
};
