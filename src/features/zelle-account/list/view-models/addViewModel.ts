import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { ZELLE_ACCOUNTS_KEY } from '../services/getZelleAccounts';
import { zelleCreateFormSchema } from '../schemas/zelleCreateForm.schema';
import { useCreateZelleAccount } from '../services/createZelle';
import type { UIEventHandler } from 'react';
import type { zelleCreateFormType } from '../types/zelleCreateForm.types';
import { handleError } from '@/shared/errors/handleError';
import { useInfiniteCustomers } from '@/features/costumers/list/services/getCostumers';

type AddViewModelProps = {
  onDialogOpenChange?: (open: boolean) => void;
};

const addViewModel = ({ onDialogOpenChange }: AddViewModelProps) => {
  const queryClient = useQueryClient();

  const infiniteCostumers = useInfiniteCustomers();
  const customers =
    infiniteCostumers.data?.pages.flatMap((page) => page.data) ?? [];

  const onScrollEndCapture: UIEventHandler<HTMLDivElement> = () => {
    if (
      infiniteCostumers.hasNextPage &&
      !infiniteCostumers.isFetchingNextPage
    ) {
      infiniteCostumers.fetchNextPage();
    }
  };

  const createMutation = useCreateZelleAccount({
    onSuccess: () => {
      toast.success('Zelle account created');
      queryClient.invalidateQueries({ queryKey: [ZELLE_ACCOUNTS_KEY] });
      onDialogOpenChange?.(false);
    },
    onError: (error) => {
      handleError<zelleCreateFormType>(error, {
        setError: addForm.setError,
      });
    },
  });

  const addForm = useForm<zelleCreateFormType>({
    resolver: zodResolver(zelleCreateFormSchema),
    defaultValues: {
      is_active: true,
    },
  });

  const onAddSubmit = (values: zelleCreateFormType) => {
    createMutation.mutate(values);
  };

  const onCancel = () => {
    addForm.reset();
    onDialogOpenChange?.(false);
  };

  return {
    addForm,
    onAddSubmit,
    createMutation,
    onCancel,
    cacheCostumers: customers,
    onScrollEndCapture,
  };
};

export default addViewModel;
