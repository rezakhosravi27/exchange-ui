import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useEditZelleAccount } from '../services/editZelle';
import { ZELLE_ACCOUNTS_KEY } from '../services/getZelleAccounts';
import { zelleEditForm } from '../schemas/zelleEditForm.schema';
import type { ZelleItemType } from '../types/zelleItem.type';
import type { UIEventHandler } from 'react';
import type { ZelleEditFormType } from '../types/zelleEditForm.type';
import { handleError } from '@/shared/errors/handleError';
import { useInfiniteCustomers } from '@/features/costumers/list/services/getCostumers';

type EditUserViewModelProps = {
  selectedItem: ZelleItemType | null;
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

  const onScrollEndCapture: UIEventHandler<HTMLDivElement> = () => {
    if (
      infiniteCostumers.hasNextPage &&
      !infiniteCostumers.isFetchingNextPage
    ) {
      infiniteCostumers.fetchNextPage();
    }
  };

  const editMutation = useEditZelleAccount({
    onSuccess: () => {
      toast.success('Zelle account updated');
      queryClient.invalidateQueries({ queryKey: [ZELLE_ACCOUNTS_KEY] });
      onDialogOpenChange(false);
    },
    onError: (error) => {
      handleError<ZelleEditFormType>(error, {
        setError: editForm.setError,
      });
    },
  });

  const editForm = useForm<ZelleEditFormType>({
    resolver: zodResolver(zelleEditForm),
    defaultValues: {
      account_holder: selectedItem?.account_holder,
      customer_id: selectedItem?.customer_id,
      alias_type: selectedItem?.alias_type,
      is_active: selectedItem?.is_active,
      zelle_alis: selectedItem?.zelle_alis,
    },
  });

  useEffect(() => {
    editForm.reset({
      account_holder: selectedItem?.account_holder,
      customer_id: selectedItem?.customer_id,
      alias_type: selectedItem?.alias_type,
      is_active: selectedItem?.is_active,
      zelle_alis: selectedItem?.zelle_alis,
    });
  }, [selectedItem]);

  const onEditSubmit = async (values: ZelleEditFormType) => {
    if (!selectedItem || !selectedItem.id) {
      toast.error('No Zelle account selected for editing.');
      return;
    }

    await editMutation.mutateAsync({
      ...values,
      id: selectedItem.id,
    });
  };

  return {
    editForm,
    onEditSubmit,
    editMutation,
    cacheCostumers: customers,
    onScrollEndCapture,
  };
};

export default editViewModel;
