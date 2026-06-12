import { useQuery } from '@tanstack/react-query';
import type { CostumerAPIResponseType } from '../types/customerAPIResponse.type';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const COSTUMER_KEY = 'costumer';

const customerFetcher = async (
  id?: number,
): Promise<CostumerAPIResponseType> => {
  const url = `${API_ENDPOINTS.COSTUMERS}/${id}?include_accounts=true`;
  const response = await apiClient.get<CostumerAPIResponseType>(url);
  return response.data;
};

export const useGetCostumer = ({
  id,
  enabled,
}: {
  id?: number;
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: [COSTUMER_KEY, id],
    queryFn: () => customerFetcher(id),
    enabled: enabled,
  });
};
