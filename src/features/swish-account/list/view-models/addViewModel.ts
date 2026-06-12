import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { SWISH_ACCOUNTS_KEY } from '../services/getSwishAccounts';
import { swishCreateFormSchema } from '../schemas/swishCreateForm.schema';
import { useCreateSwishAccount } from '../services/createSwish';
import type { UIEventHandler } from 'react';
import type { SwishCreateFormType } from '../types/swishCreateForm.types';
import { handleError } from '@/shared/errors/handleError';
import { useInfiniteCustomers } from '@/features/costumers/list/services/getCostumers';

type AddViewModelProps = {
  onDialogOpenChange?: (open: boolean) => void;
};

const addViewModel = ({ onDialogOpenChange }: AddViewModelProps) => {
  const queryClient = useQueryClient();

  const infiniteCostumers = useInfiniteCustomers();
  const costumers =
    infiniteCostumers.data?.pages.flatMap((page) => page.data) ?? [];

  const onScrollEndCapture: UIEventHandler<HTMLDivElement> = () => {
    if (
      infiniteCostumers.hasNextPage &&
      !infiniteCostumers.isFetchingNextPage
    ) {
      infiniteCostumers.fetchNextPage();
    }
  };

  const createMutation = useCreateSwishAccount({
    onSuccess: () => {
      toast.success('Swish account created');
      queryClient.invalidateQueries({ queryKey: [SWISH_ACCOUNTS_KEY] });
      onDialogOpenChange?.(false);
    },
    onError: (error) => {
      handleError<SwishCreateFormType>(error, {
        setError: addForm.setError,
      });
    },
  });

  const addForm = useForm<SwishCreateFormType>({
    resolver: zodResolver(swishCreateFormSchema),
    defaultValues: {
      is_active: true,
    },
  });

  const onAddSubmit = (values: SwishCreateFormType) => {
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
    cacheCostumers: costumers,
    onScrollEndCapture,
  };
};

export default addViewModel;
