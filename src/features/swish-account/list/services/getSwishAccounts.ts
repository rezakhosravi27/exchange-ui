import { useQuery } from '@tanstack/react-query';
import { mapSwishListAPIToSwishListModel } from '../model/swishList.model';
import type { PaginationState } from '@tanstack/react-table';
import type { SwishListAPIType } from '../types/swishListAPI.type';
import type { SwishListType } from '../types/swishList.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const SWISH_ACCOUNTS_KEY = 'swish_accounts';

export type SwishAccountsFilters = {
  mobile_number?: string;
  email?: string;
  id_number?: string;
};

const swishAccountsFetcher = async (
  pagination: PaginationState,
  filters: SwishAccountsFilters = {},
): Promise<SwishListAPIType> => {
  const params = new URLSearchParams();
  params.set('page', String(pagination.pageIndex + 1));
  params.set('perPage', String(pagination.pageSize));
  if (filters.mobile_number) params.set('mobile_number', filters.mobile_number);
  if (filters.email) params.set('email', filters.email);
  if (filters.id_number) params.set('id_number', filters.id_number);

  const url = `${API_ENDPOINTS.SWISH_ACCOUNTS}?${params.toString()}`;
  const response = await apiClient.get<SwishListAPIType>(url);
  return response.data;
};

export const useGetSwishAccounts = (
  pagination: PaginationState,
  filters: SwishAccountsFilters = {},
) => {
  return useQuery({
    queryKey: [
      SWISH_ACCOUNTS_KEY,
      pagination.pageIndex,
      pagination.pageSize,
      filters.mobile_number ?? '',
      filters.email ?? '',
      filters.id_number ?? '',
    ],
    queryFn: () => swishAccountsFetcher(pagination, filters),
    select: (data): SwishListType => mapSwishListAPIToSwishListModel(data),
  });
};
