import { useQuery } from '@tanstack/react-query';
import { profileResponseSchema } from '../schemas/profileResponse.schema';
import { mapProfileToModel } from '../models/profile.model';
import type { ProfileResponseType } from '../types/profileResponse.type';
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';
import { validateResponse } from '@/shared/utils/validateResponse';

const PROFILE_QUERY_KEY = ['profile', 'me'] as const;

const profileFetcher = async (): Promise<ProfileResponseType> => {
  const response = await apiClient.get(API_ENDPOINTS.ME);
  return validateResponse(response.data, profileResponseSchema);
};

export const useProfile = () => {
  return useQuery({
    queryKey: PROFILE_QUERY_KEY,
    queryFn: profileFetcher,
    select: (data) => mapProfileToModel(data.data),
  });
};
