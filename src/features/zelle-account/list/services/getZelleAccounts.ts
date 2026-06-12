import { useQuery } from '@tanstack/react-query';
import { mapZelleListAPIToZelleListModel } from '../model/zellList.model';
import type { PaginationState } from '@tanstack/react-table';
import type { ZelleListAPIType } from '../types/zelleListAPI.type';
import type { ZelleListType } from '../types/zelleList.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const ZELLE_ACCOUNTS_KEY = 'zelle_accounts';

export type ZelleAccountsFilters = {
  mobile_number?: string;
  email?: string;
  id_number?: string;
};

const zelleAccountsFetcher = async (
  pagination: PaginationState,
  filters: ZelleAccountsFilters = {},
): Promise<ZelleListAPIType> => {
  const params = new URLSearchParams();
  params.set('page', String(pagination.pageIndex + 1));
  params.set('perPage', String(pagination.pageSize));
  if (filters.mobile_number) params.set('mobile_number', filters.mobile_number);
  if (filters.email) params.set('email', filters.email);
  if (filters.id_number) params.set('id_number', filters.id_number);

  const url = `${API_ENDPOINTS.ZELLE_ACCOUNTS}?${params.toString()}`;
  const response = await apiClient.get<ZelleListAPIType>(url);
  return response.data;
};

export const useGetZelleAccounts = (
  pagination: PaginationState,
  filters: ZelleAccountsFilters = {},
) => {
  return useQuery({
    queryKey: [
      ZELLE_ACCOUNTS_KEY,
      pagination.pageIndex,
      pagination.pageSize,
      filters.mobile_number ?? '',
      filters.email ?? '',
      filters.id_number ?? '',
    ],
    queryFn: () => zelleAccountsFetcher(pagination, filters),
    select: (data): ZelleListType => mapZelleListAPIToZelleListModel(data),
  });
};
