import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useEdit } from '../services/editPaypal';
import { PAYPALS_KEY } from '../services/getPaypals';
import { paypalEditFormSchema } from '../schemas/paypalEditForm.schema';
import type { PaypalType } from '../types/paypal.type';
import type { PaypalEditFormType } from '../types/paypalEditForm.type';
import { handleError } from '@/shared/errors/handleError';
import { useInfiniteCustomers } from '@/features/costumers/list/services/getCostumers';

type EditUserViewModelProps = {
  selectedItem: PaypalType | null;
  onDialogOpenChange: (open: boolean) => void;
};

const editViewModel = ({
  selectedItem,
  onDialogOpenChange,
}: EditUserViewModelProps) => {
  const queryClient = useQueryClient();

  const infiniteCostumers = useInfiniteCustomers();
  const customers =
    infiniteCostumers.data?.pages.flatMap((page) => page.data) ?? [];

  const editMutation = useEdit({
    onSuccess: () => {
      toast.success('Paypal updated');
      queryClient.invalidateQueries({ queryKey: [PAYPALS_KEY] });
      onDialogOpenChange(false);
    },
    onError: (error) => {
      handleError<PaypalEditFormType>(error, {
        setError: editForm.setError,
      });
    },
  });

  const editForm = useForm<PaypalEditFormType>({
    resolver: zodResolver(paypalEditFormSchema),
    defaultValues: {
      account_holder: selectedItem?.account_holder,
      customer_id: selectedItem?.customer_id,
      email: selectedItem?.email,
      is_active: selectedItem?.is_active,
    },
  });

  useEffect(() => {
    editForm.reset({
      account_holder: selectedItem?.account_holder,
      customer_id: selectedItem?.customer_id,
      email: selectedItem?.email,
      is_active: selectedItem?.is_active,
    });
  }, [selectedItem]);

  const onEditSubmit = async (values: PaypalEditFormType) => {
    if (!selectedItem || !selectedItem.id) {
      toast.error('No paypal selected for editing.');
      return;
    }

    await editMutation.mutateAsync({
      ...values,
      id: selectedItem.id,
    });
  };

  return { editForm, onEditSubmit, editMutation, cacheCostumers: customers };
};

export default editViewModel;
