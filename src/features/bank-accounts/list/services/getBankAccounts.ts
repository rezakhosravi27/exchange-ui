import { useQuery } from '@tanstack/react-query';
import type { PaginationState } from '@tanstack/react-table';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { BankAccountListAPIType } from '../types/bankAccountListAPI.type';
import { buildQueryString } from '@/shared/utils/buildQueryString';
import { removeUndefined } from '@/shared/utils/removeUndefined';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const BANK_ACCOUNTS_KEY = 'bank_accounts';

const bankAccountsFetcher = async (
  pagination: PaginationState,
  filters?: FiltersFormType,
) => {
  const baseParams = {
    page: pagination.pageIndex + 1,
    perPage: pagination.pageSize,
    ...filters,
  };

  const cleaned = removeUndefined(baseParams);

  const url = `${API_ENDPOINTS.BANK_ACCOUNTS}?${buildQueryString(cleaned)}`;

  const response = await apiClient.get<BankAccountListAPIType>(url);
  return response.data;
};

export const useGetBankAccounts = (
  pagination: PaginationState,
  filters?: FiltersFormType,
) => {
  return useQuery({
    queryKey: [BANK_ACCOUNTS_KEY, pagination, filters],
    queryFn: () => bankAccountsFetcher(pagination, filters),
  });
};
