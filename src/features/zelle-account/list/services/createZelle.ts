import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { zelleCreateFormType } from '../types/zelleCreateForm.types';
import type { ZelleCreateResponseType } from '../types/zelleCreateResponse.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const CREATE_ZELLE_ACCOUNT_KEY = 'create_zelle_account';

const createZelleAccountFetcher = async (
  payload: zelleCreateFormType,
): Promise<ZelleCreateResponseType> => {
  const response = await apiClient.post<ZelleCreateResponseType>(
    API_ENDPOINTS.ZELLE_ACCOUNTS,
    payload,
  );
  return response.data;
};

export const useCreateZelleAccount = (
  options?: UseMutationOptions<
    ZelleCreateResponseType,
    AxiosError,
    zelleCreateFormType
  >,
) => {
  return useMutation({
    mutationFn: createZelleAccountFetcher,
    mutationKey: [CREATE_ZELLE_ACCOUNT_KEY],

    ...options,
  });
};

export type { ZelleCreateResponseType };
