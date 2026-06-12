import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useEditSwishAccount } from '../services/editSwish';
import { SWISH_ACCOUNTS_KEY } from '../services/getSwishAccounts';
import { swishEditForm } from '../schemas/swishEditForm.schema';
import type { SwishItemType } from '../types/swishItem.type';
import type { SwishEditFormType } from '../types/swishEditForm.type';
import { handleError } from '@/shared/errors/handleError';

type EditUserViewModelProps = {
  selectedItem: SwishItemType | null;
  onDialogOpenChange: (open: boolean) => void;
};

const editViewModel = ({
  selectedItem,
  onDialogOpenChange,
}: EditUserViewModelProps) => {
  const queryClient = useQueryClient();

  const editMutation = useEditSwishAccount({
    onSuccess: () => {
      toast.success('Swish account updated');
      queryClient.invalidateQueries({ queryKey: [SWISH_ACCOUNTS_KEY] });
      onDialogOpenChange(false);
    },
    onError: (error) => {
      handleError<SwishEditFormType>(error, {
        setError: editForm.setError,
      });
    },
  });

  const editForm = useForm<SwishEditFormType>({
    resolver: zodResolver(swishEditForm),
    defaultValues: {
      account_holder: selectedItem?.account_holder,
      phone_number: selectedItem?.phone_number,
      is_active: selectedItem?.is_active,
    },
  });

  useEffect(() => {
    editForm.reset({
      account_holder: selectedItem?.account_holder,
      phone_number: selectedItem?.phone_number,
      is_active: selectedItem?.is_active,
    });
  }, [selectedItem, editForm]);

  const onEditSubmit = async (values: SwishEditFormType) => {
    if (!selectedItem || !selectedItem.id) {
      toast.error('No Swish account selected for editing.');
      return;
    }

    await editMutation.mutateAsync({
      ...values,
      id: selectedItem.id,
    });
  };

  return { editForm, onEditSubmit, editMutation };
};

export default editViewModel;
