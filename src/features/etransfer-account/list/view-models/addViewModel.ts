import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { ETRANSFER_ACCOUNTS_KEY } from '../services/getEtransferAccounts';
import { etransferCreateFormSchema } from '../schemas/etransferCreateForm.schema';
import { useCreateEtransferAccount } from '../services/createEtransfer';
import type { UIEventHandler } from 'react';
import type { EtransferCreateFormType } from '../types/etransferCreateForm.types';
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

  const createMutation = useCreateEtransferAccount({
    onSuccess: () => {
      toast.success('E-transfer account created');
      queryClient.invalidateQueries({ queryKey: [ETRANSFER_ACCOUNTS_KEY] });
      onDialogOpenChange?.(false);
    },
    onError: (error) => {
      handleError<EtransferCreateFormType>(error, {
        setError: addForm.setError,
      });
    },
  });

  const addForm = useForm<EtransferCreateFormType>({
    resolver: zodResolver(etransferCreateFormSchema),
    defaultValues: {
      is_active: true,
    },
  });

  const onAddSubmit = (values: EtransferCreateFormType) => {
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
