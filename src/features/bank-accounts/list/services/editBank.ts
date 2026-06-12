import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { BankEditFormType } from '../types/bankEditForm.type';
import type { BankEditResponseType } from '../types/bankEditResponse.type';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EDIT_Bank_KEY = 'edit_bank_key';

const editFetcher = async (
  params: BankEditFormType,
): Promise<BankEditResponseType> => {
  const url = `${API_ENDPOINTS.BANK_ACCOUNTS}/${params.id}`;
  const response = await apiClient.put<BankEditResponseType>(url, params);
  return response.data;
};

export const useEdit = (
  options?: UseMutationOptions<
    BankEditResponseType,
    AxiosError,
    BankEditFormType
  >,
) => {
  return useMutation<BankEditResponseType, AxiosError, BankEditFormType>({
    mutationFn: editFetcher,
    mutationKey: [EDIT_Bank_KEY],
    ...options,
  });
};
