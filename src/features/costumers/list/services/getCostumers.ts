import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { mapCostumerListAPIToCostumerListModel } from '../models/costumerList.model';
import type { PaginationState } from '@tanstack/react-table';
import type { CostumerListAPIType } from '../types/costumerListAPI.type';
import type { CustomersFilters } from '../types/customersFilters.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const COSTUMERS_KEY = 'costumers';

const buildQueryString = ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters?: CustomersFilters;
}) => {
  const searchParams = new URLSearchParams({
    page: String(pagination.pageIndex + 1),
    perPage: String(pagination.pageSize),
  });

  if (filters) {
    Object.entries(filters).forEach(([key, value]) => {
      if (typeof value === 'string' && value.trim() !== '') {
        searchParams.set(key, value);
      }
    });
  }

  return searchParams.toString();
};

const costumersFetcher = async ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters?: CustomersFilters;
}): Promise<CostumerListAPIType> => {
  const query = buildQueryString({ pagination, filters });
  const url = `${API_ENDPOINTS.COSTUMERS}?${query}`;
  const response = await apiClient.get<CostumerListAPIType>(url);
  return response.data;
};

export const useGetCostumers = ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters?: CustomersFilters;
}) => {
  return useQuery({
    queryKey: [COSTUMERS_KEY, pagination, filters],
    queryFn: () => costumersFetcher({ pagination, filters }),
    select: (data) => {
      return mapCostumerListAPIToCostumerListModel(data);
    },
  });
};

export const useInfiniteCustomers = () => {
  return useInfiniteQuery({
    queryKey: [COSTUMERS_KEY],
    queryFn: async ({ pageParam = 1 }: { pageParam: number }) => {
      const pagination = { pageIndex: pageParam - 1, pageSize: 20 };
      return costumersFetcher({ pagination });
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { pagination } = lastPage;

      if (pagination.next_page_url) {
        return pagination.current_page + 1;
      }

      return undefined;
    },
  });
};
