import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { ZelleEditRequestType } from '../types/zelleEditRequest.type';
import type { ZelleEditResponseType } from '../types/zelleEditResponse.type';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EDIT_ZELLE_ACCOUNT_KEY = 'edit_zelle_account';

const editFetcher = async (
  params: ZelleEditRequestType,
): Promise<ZelleEditResponseType> => {
  const url = `${API_ENDPOINTS.ZELLE_ACCOUNTS}/${params.id}`;
  const response = await apiClient.put<ZelleEditResponseType>(url, params);
  return response.data;
};

export const useEditZelleAccount = (
  options?: UseMutationOptions<
    ZelleEditResponseType,
    AxiosError,
    ZelleEditRequestType
  >,
) => {
  return useMutation<ZelleEditResponseType, AxiosError, ZelleEditRequestType>({
    mutationFn: editFetcher,
    mutationKey: [EDIT_ZELLE_ACCOUNT_KEY],
    ...options,
  });
};
