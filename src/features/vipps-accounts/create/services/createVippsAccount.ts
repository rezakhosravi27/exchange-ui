import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { CreateVippsAccount } from '../types/createVippsAccount.type';
import type { VippsAccountAPIType } from '@/features/vipps-accounts/list/types/vippsAccountAPI.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const CREATE_VIPPS_ACCOUNT_KEY = 'create_vipps_account';

const createVippsAccountFetcher = async (
  params: CreateVippsAccount,
): Promise<VippsAccountAPIType> => {
  const response = await apiClient.post<VippsAccountAPIType>(
    API_ENDPOINTS.VIPPS_ACCOUNTS,
    params,
  );
  return response.data;
};

export const useCreateVippsAccount = (
  options?: UseMutationOptions<
    VippsAccountAPIType,
    AxiosError,
    CreateVippsAccount
  >,
) => {
  return useMutation<VippsAccountAPIType, AxiosError, CreateVippsAccount>({
    mutationFn: createVippsAccountFetcher,
    mutationKey: [CREATE_VIPPS_ACCOUNT_KEY],
    ...options,
  });
};
