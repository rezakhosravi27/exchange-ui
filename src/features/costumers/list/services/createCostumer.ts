import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { CostumerResponseType } from '../types/costumerResponse.type';
import type { CostumerRequestType } from '../types/costumerRequest.type';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const CREATE_COSTUMER_KEY = 'create_costumer_key';

const createCostumerFetcher = async (
  params: CostumerRequestType,
): Promise<CostumerResponseType> => {
  const response = await apiClient.post<CostumerResponseType>(
    API_ENDPOINTS.COSTUMERS,
    params,
  );
  return response.data;
};

export const useCreateCostumer = (
  options?: UseMutationOptions<
    CostumerResponseType,
    AxiosError,
    CostumerRequestType
  >,
) => {
  return useMutation({
    mutationFn: createCostumerFetcher,
    mutationKey: [CREATE_COSTUMER_KEY],
    ...options,
  });
};
