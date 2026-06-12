import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { PAYPALS_KEY } from '../services/getPaypals';
import { paypalCreateFormSchema } from '../schemas/paypalCreateForm.schema';
import { useCreate } from '../services/createPaypal';
import type { UIEventHandler } from 'react';
import type { PaypalCreateFormType } from '../types/paypalCreateForm.type';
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

  const createMutation = useCreate({
    onSuccess: () => {
      toast.success('Paypal account created');
      queryClient.invalidateQueries({ queryKey: [PAYPALS_KEY] });
      onDialogOpenChange?.(false);
    },
    onError: (error) => {
      handleError<PaypalCreateFormType>(error, {
        setError: addForm.setError,
      });
    },
  });

  const addForm = useForm<PaypalCreateFormType>({
    resolver: zodResolver(paypalCreateFormSchema),
    defaultValues: {
      is_active: true,
    },
  });

  const onAddSubmit = (values: PaypalCreateFormType) => {
    createMutation.mutate(values);
  };

  const onCancel = () => {
    addForm.reset();
    onDialogOpenChange?.(false);
  };

  const onScrollEndCapture: UIEventHandler<HTMLDivElement> = () => {
    if (
      infiniteCostumers.hasNextPage &&
      !infiniteCostumers.isFetchingNextPage
    ) {
      infiniteCostumers.fetchNextPage();
    }
  };

  return {
    addForm,
    onAddSubmit,
    createMutation,
    onCancel,
    customers,
    infiniteCostumers,
    onScrollEndCapture,
  };
};

export default addViewModel;
