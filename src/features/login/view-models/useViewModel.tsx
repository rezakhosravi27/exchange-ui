import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate, useRouter } from '@tanstack/react-router';
import { toast } from 'sonner';
import { loginSchema } from '../schemas/login.schema';
import { useLogin } from '../services/login';
import { mapLoginModelToLoginRequest } from '../models/loginRequest.model';
import type { LoginType } from '../types/login.type';
import { useAuth } from '@/context/auth';
import { Route } from '@/routes/auth/login';

const fallback = '/home' as const;

const useViewModel = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const router = useRouter();
  const search = Route.useSearch();

  const loginForm = useForm<LoginType>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useLogin({
    onSuccess: async (data) => {
      await login(data);
      await router.invalidate();
      await navigate({ to: search.redirect || fallback });
    },
    onError: () => {
      toast.error('Invalid username or password', {
        dismissible: true,
      });
    },
  });

  async function onSubmit(data: LoginType) {
    await loginMutation.mutateAsync(mapLoginModelToLoginRequest(data));
  }

  return { loginForm, onSubmit, loginMutation };
};

export default useViewModel;
