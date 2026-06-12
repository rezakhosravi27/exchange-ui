import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import type { LoginResponseType } from '../types/loginResponse.type';
import type { LoginRequestType } from '../types/loginAPI.type';
import type { AxiosError } from '@/shared/services/apiClient';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const LOGIN_KEY = 'login';

const loginFetcher = async (
  params: LoginRequestType,
): Promise<LoginResponseType> => {
  const response = await apiClient.post<LoginResponseType>(
    API_ENDPOINTS.LOGIN,
    params,
  );
  return response.data;
};

export const useLogin = (
  options?: UseMutationOptions<LoginResponseType, AxiosError, LoginRequestType>,
) => {
  return useMutation({
    mutationFn: loginFetcher,
    mutationKey: [LOGIN_KEY],
    ...options,
  });
};
