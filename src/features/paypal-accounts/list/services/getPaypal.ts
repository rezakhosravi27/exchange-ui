import { useQuery } from '@tanstack/react-query';
import { mapPaypalAPIToPaypalModel } from '../models/paypal.model';
import type { PaypalAPIResponseType } from '../types/paypalAPIResponse.type';
import type { AxiosError } from '@/shared/services/apiClient';
import { apiClient } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';

export const PAYPAL_KEY = 'paypal';

const paypalFetcher = async (id?: number): Promise<PaypalAPIResponseType> => {
  const url = `${API_ENDPOINTS.PAYPAL_ACCOUNTS}/${id}`;
  const response = await apiClient.get<PaypalAPIResponseType>(url);
  return response.data;
};

export const useGetPaypal = ({ id, open }: { id?: number; open?: boolean }) => {
  return useQuery<PaypalAPIResponseType, AxiosError, PaypalAPIResponseType>({
    queryKey: [PAYPAL_KEY, id],
    queryFn: () => paypalFetcher(id),
    select: (data) => ({
      data: mapPaypalAPIToPaypalModel(data.data),
      message: data.message,
    }),
    enabled: open,
  });
};
