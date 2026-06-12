import { useQuery } from '@tanstack/react-query';
import { mapPaypalListAPIToPaypalListModel } from '../models/paypalList.model';
import type { PaypalListAPIResponseType } from '../types/paypalListAPIResponse.type';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { PaginationState } from '@tanstack/react-table';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const PAYPALS_KEY = 'paypals';

const paypalsFetcher = async ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters: FiltersFormType;
}): Promise<PaypalListAPIResponseType> => {
  const url = `${API_ENDPOINTS.PAYPAL_ACCOUNTS}?page=${pagination.pageIndex + 1}&perPage=${pagination.pageSize}&mobile_number=${filters.mobile_number}&id_number=${filters.id_number}&email=${filters.email}`;
  const response = await apiClient.get<PaypalListAPIResponseType>(url);
  return response.data;
};

export const useGetPaypals = ({
  pagination,
  filters,
}: {
  pagination: PaginationState;
  filters: FiltersFormType;
}) => {
  return useQuery({
    queryKey: [PAYPALS_KEY, pagination, filters],
    queryFn: () => paypalsFetcher({ pagination, filters }),
    select: (data) => {
      return mapPaypalListAPIToPaypalListModel(data);
    },
  });
};
