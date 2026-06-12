import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from '@tanstack/react-router';
import { useForm } from 'react-hook-form';
import { useCreateBankAccount } from '../services/createBankAccount';
import { createBankAccountSchema } from '../schemas/createBankAccount.schema';
import type zod from 'zod';

const useCreateViewModel = () => {
  const navigate = useNavigate();
  const createForm = useForm<zod.infer<typeof createBankAccountSchema>>({
    resolver: zodResolver(createBankAccountSchema),
  });

  const mutation = useCreateBankAccount({
    onSuccess: () => {
      navigate({ to: '/accounts/bank' });
    },
  });

  const onSubmit = (values: zod.infer<typeof createBankAccountSchema>) => {
    mutation.mutate(values);
  };

  const onCancel = () => {
    navigate({ to: '/accounts/bank' });
  };

  return { createForm, onSubmit, onCancel, mutation };
};

export default useCreateViewModel;

