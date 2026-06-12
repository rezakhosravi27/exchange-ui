import { useQuery } from '@tanstack/react-query';
import z from 'zod';
import { API_ENDPOINTS } from '../constants/apiEndpoints';
import { UserRole } from '../types/userRoles.type';
import { apiClient } from './apiClient';
import type zod from 'zod';

export const meAPISchema = z.object({
  message: z.string(),
  data: z.object({
    id: z.number(),
    first_name: z.string(),
    last_name: z.string(),
    username: z.string(),
    mobile_number: z.string(),
    email: z.string().email(),
    national_code: z.string(),
    created_at: z.string(),
    updated_at: z.string(),
    role: z.array(
      z.enum([UserRole.owner, UserRole.operator, UserRole.accountant]),
    ),
  }),
});

type MeType = zod.infer<typeof meAPISchema>;

export const ME_KEY = 'me_data';

const meFetcher = async (): Promise<MeType> => {
  const response = await apiClient.get(API_ENDPOINTS.ME);
  return response.data;
};

export const useGetMe = () => {
  return useQuery({
    queryKey: [ME_KEY],
    queryFn: meFetcher,
  });
};
