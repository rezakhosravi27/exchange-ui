import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { SwishCreateFormType } from '../types/swishCreateForm.types';
import type { SwishCreateResponseType } from '../types/swishCreateResponse.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const CREATE_SWISH_ACCOUNT_KEY = 'create_swish_account';

const createSwishAccountFetcher = async (
  payload: SwishCreateFormType,
): Promise<SwishCreateResponseType> => {
  const response = await apiClient.post<SwishCreateResponseType>(
    API_ENDPOINTS.SWISH_ACCOUNTS,
    payload,
  );
  return response.data;
};

export const useCreateSwishAccount = (
  options?: UseMutationOptions<
    SwishCreateResponseType,
    AxiosError,
    SwishCreateFormType
  >,
) => {
  return useMutation({
    mutationFn: createSwishAccountFetcher,
    mutationKey: [CREATE_SWISH_ACCOUNT_KEY],

    ...options,
  });
};

export type { SwishCreateResponseType };
