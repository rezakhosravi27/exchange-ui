import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { EtransferCreateFormType } from '../types/etransferCreateForm.types';
import type { EtransferCreateResponseType } from '../types/etransferCreateResponse.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const CREATE_ETRANSFER_ACCOUNT_KEY = 'create_etransfer_account';

const createEtransferAccountFetcher = async (
  payload: EtransferCreateFormType,
): Promise<EtransferCreateResponseType> => {
  const response = await apiClient.post<EtransferCreateResponseType>(
    API_ENDPOINTS.ETRANSFER_ACCOUNTS,
    payload,
  );
  return response.data;
};

export const useCreateEtransferAccount = (
  options?: UseMutationOptions<
    EtransferCreateResponseType,
    AxiosError,
    EtransferCreateFormType
  >,
) => {
  return useMutation({
    mutationFn: createEtransferAccountFetcher,
    mutationKey: [CREATE_ETRANSFER_ACCOUNT_KEY],

    ...options,
  });
};

export type { EtransferCreateResponseType };
