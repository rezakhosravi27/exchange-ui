import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { CostumerEditRequestType } from '../types/costumerEditRequestType';

import type { CostumerEditResponseType } from '../types/costumerEditResponse.type';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const EDIT_COSTUMER_KEY = 'edit_costumer_key';

const editCostumerFetcher = async (
  params: CostumerEditRequestType,
): Promise<CostumerEditResponseType> => {
  const url = `${API_ENDPOINTS.COSTUMERS}/${params.id}`;
  const response = await apiClient.put<CostumerEditResponseType>(url, params);
  return response.data;
};

export const useEditCostumer = (
  options?: UseMutationOptions<
    CostumerEditResponseType,
    AxiosError,
    CostumerEditRequestType
  >,
) => {
  return useMutation<
    CostumerEditResponseType,
    AxiosError,
    CostumerEditRequestType
  >({
    mutationFn: editCostumerFetcher,
    mutationKey: [EDIT_COSTUMER_KEY],
    ...options,
  });
};
