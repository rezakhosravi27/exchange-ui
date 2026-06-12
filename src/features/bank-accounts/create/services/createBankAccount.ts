import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { CreateBankAccount } from '../types/createBankAccount.type';
import type { BankAccountAPIType } from '@/features/bank-accounts/list/types/bankAccountAPI.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { BANK_ACCOUNTS_KEY } from '@/features/bank-accounts/list/services/getBankAccounts';

const CREATE_BANK_ACCOUNT_KEY = 'create_bank_account';

const createBankAccountFetcher = async (
  payload: CreateBankAccount,
): Promise<BankAccountAPIType> => {
  const response = await apiClient.post<BankAccountAPIType>(
    API_ENDPOINTS.BANK_ACCOUNTS,
    payload,
  );
  return response.data;
};

export const useCreateBankAccount = (
  options?: UseMutationOptions<
    BankAccountAPIType,
    AxiosError,
    CreateBankAccount
  >,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createBankAccountFetcher,
    mutationKey: [CREATE_BANK_ACCOUNT_KEY],
    onSuccess: (data, variables, onMutateResult, context) => {
      queryClient.invalidateQueries({ queryKey: [BANK_ACCOUNTS_KEY] });
      options?.onSuccess?.(data, variables, onMutateResult, context);
    },
    ...options,
  });
};
