import { useQuery } from '@tanstack/react-query';
import { mapEtransferListAPIToEtransferListModel } from '../model/etransferList.model';
import type { PaginationState } from '@tanstack/react-table';
import type { EtransferListAPIType } from '../types/etransferListAPI.type';
import type { EtransferListType } from '../types/etransferList.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const ETRANSFER_ACCOUNTS_KEY = 'etransfer_accounts';

export type EtransferAccountsFilters = {
  mobile_number?: string;
  id_number?: string;
  email?: string;
};

const etransferAccountsFetcher = async (
  pagination: PaginationState,
  filters: EtransferAccountsFilters = {},
): Promise<EtransferListAPIType> => {
  const params = new URLSearchParams();
  params.set('page', String(pagination.pageIndex + 1));
  params.set('perPage', String(pagination.pageSize));
  if (filters.mobile_number) params.set('mobile_number', filters.mobile_number);
  if (filters.id_number) params.set('id_number', filters.id_number);
  if (filters.email) params.set('email', filters.email);

  const url = `${API_ENDPOINTS.ETRANSFER_ACCOUNTS}?${params.toString()}`;
  const response = await apiClient.get<EtransferListAPIType>(url);
  return response.data;
};

export const useGetEtransferAccounts = (
  pagination: PaginationState,
  filters: EtransferAccountsFilters = {},
) => {
  return useQuery({
    queryKey: [
      ETRANSFER_ACCOUNTS_KEY,
      pagination.pageIndex,
      pagination.pageSize,
      filters.mobile_number ?? '',
      filters.id_number ?? '',
      filters.email ?? '',
    ],
    queryFn: () => etransferAccountsFetcher(pagination, filters),
    select: (data): EtransferListType =>
      mapEtransferListAPIToEtransferListModel(data),
  });
};
