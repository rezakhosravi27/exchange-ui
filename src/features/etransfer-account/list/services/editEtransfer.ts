import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { EtransferEditRequestType } from '../types/etransferEditRequest.type';
import type { EtransferEditResponseType } from '../types/etransferEditResponse.type';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EDIT_ETRANSFER_ACCOUNT_KEY = 'edit_etransfer_account';

const editFetcher = async (
  params: EtransferEditRequestType,
): Promise<EtransferEditResponseType> => {
  const url = `${API_ENDPOINTS.ETRANSFER_ACCOUNTS}/${params.id}`;
  const response = await apiClient.put<EtransferEditResponseType>(url, params);
  return response.data;
};

export const useEditEtransferAccount = (
  options?: UseMutationOptions<
    EtransferEditResponseType,
    AxiosError,
    EtransferEditRequestType
  >,
) => {
  return useMutation<EtransferEditResponseType, AxiosError, EtransferEditRequestType>({
    mutationFn: editFetcher,
    mutationKey: [EDIT_ETRANSFER_ACCOUNT_KEY],
    ...options,
  });
};
