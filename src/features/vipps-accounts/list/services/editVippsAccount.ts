import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import type { CreateVippsAccount } from '@/features/vipps-accounts/create/types/createVippsAccount.type';
import type { VippsAccountAPIType } from '@/features/vipps-accounts/list/types/vippsAccountAPI.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

const EDIT_VIPPS_ACCOUNT_KEY = 'edit_vipps_account';

type EditPayload = { id: number; body: CreateVippsAccount };

const editVippsAccountFetcher = async (
  payload: EditPayload,
): Promise<VippsAccountAPIType> => {
  const url = `${API_ENDPOINTS.VIPPS_ACCOUNTS}/${payload.id}`;
  const response = await apiClient.put<VippsAccountAPIType>(url, payload.body);
  return response.data;
};

export const useEditVippsAccount = (
  options?: UseMutationOptions<VippsAccountAPIType, AxiosError, EditPayload>,
) => {
  return useMutation({
    mutationFn: editVippsAccountFetcher,
    mutationKey: [EDIT_VIPPS_ACCOUNT_KEY],

    ...options,
  });
};
