import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const DELETE_COSTUMER_KEY = 'delete_costumer_key';

const deleteCostumerFetcher = async (id: number): Promise<string> => {
  const url = `${API_ENDPOINTS.COSTUMERS}/${id}`;
  const response = await apiClient.delete<string>(url);
  return response.data;
};

export const useDeleteCostumer = (
  options?: UseMutationOptions<string, AxiosError, number>,
) => {
  return useMutation({
    mutationFn: deleteCostumerFetcher,
    mutationKey: [DELETE_COSTUMER_KEY],
    ...options,
  });
};
