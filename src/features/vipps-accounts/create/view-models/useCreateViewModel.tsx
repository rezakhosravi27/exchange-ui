import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { useCreateVippsAccount } from '../services/createVippsAccount';
import { createVippsAccountSchema } from '../schemas/createVippsAccount.schema';
import type zod from 'zod';

const useCreateViewModel = () => {
  const navigate = useNavigate();
  const createForm = useForm<zod.infer<typeof createVippsAccountSchema>>({
    resolver: zodResolver(createVippsAccountSchema),
    defaultValues: {
      is_active: true,
    },
  });

  const mutation = useCreateVippsAccount({
    onSuccess: () => {
      navigate({ to: '/accounts/vipps' });
    },
  });

  const onSubmit = (values: zod.infer<typeof createVippsAccountSchema>) => {
    mutation.mutate(values);
  };

  const onCancel = () => {
    navigate({ to: '/accounts/vipps' });
  };

  return { createForm, onSubmit, onCancel, mutation };
};

export default useCreateViewModel;
