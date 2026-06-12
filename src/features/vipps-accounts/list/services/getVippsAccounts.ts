import { useQuery } from '@tanstack/react-query';
import { mapVippsAccountListAPIToModel } from '../models/vippsAccountList.model';
import type { PaginationState } from '@tanstack/react-table';
import type { VippsAccountListAPIType } from '../types/vippsAccountListAPI.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const VIPPS_ACCOUNTS_KEY = 'vipps_accounts';

export interface VippsAccountsFilters {
  mobile_number?: string;
  email?: string;
  id_number?: string;
}

const vippsAccountsFetcher = async (
  pagination: PaginationState,
  filters: VippsAccountsFilters = {},
) => {
  const params = new URLSearchParams();
  params.set('page', String(pagination.pageIndex + 1));
  params.set('perPage', String(pagination.pageSize));
  if (filters.mobile_number) params.set('mobile_number', filters.mobile_number);
  if (filters.email) params.set('email', filters.email);
  if (filters.id_number) params.set('id_number', filters.id_number);

  const url = `${API_ENDPOINTS.VIPPS_ACCOUNTS}?${params.toString()}`;
  const response = await apiClient.get<VippsAccountListAPIType>(url);
  return response.data;
};

export const useGetVippsAccounts = (
  pagination: PaginationState,
  filters: VippsAccountsFilters = {},
) => {
  return useQuery({
    queryKey: [
      VIPPS_ACCOUNTS_KEY,
      pagination.pageIndex,
      pagination.pageSize,
      filters.mobile_number ?? '',
      filters.email ?? '',
      filters.id_number ?? '',
    ],
    queryFn: () => vippsAccountsFetcher(pagination, filters),
    select: (data) => mapVippsAccountListAPIToModel(data),
  });
};
