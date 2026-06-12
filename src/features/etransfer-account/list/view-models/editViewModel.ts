import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useEditEtransferAccount } from '../services/editEtransfer';
import { ETRANSFER_ACCOUNTS_KEY } from '../services/getEtransferAccounts';
import { etransferEditForm } from '../schemas/etransferEditForm.schema';
import type { EtransferItemType } from '../types/etransferItem.type';
import type { EtransferEditFormType } from '../types/etransferEditForm.type';
import { handleError } from '@/shared/errors/handleError';

type EditUserViewModelProps = {
  selectedItem: EtransferItemType | null;
  onDialogOpenChange: (open: boolean) => void;
};

const editViewModel = ({
  selectedItem,
  onDialogOpenChange,
}: EditUserViewModelProps) => {
  const queryClient = useQueryClient();

  const editMutation = useEditEtransferAccount({
    onSuccess: () => {
      toast.success('E-transfer account updated');
      queryClient.invalidateQueries({ queryKey: [ETRANSFER_ACCOUNTS_KEY] });
      onDialogOpenChange(false);
    },
    onError: (error) => {
      handleError<EtransferEditFormType>(error, {
        setError: editForm.setError,
      });
    },
  });

  const editForm = useForm<EtransferEditFormType>({
    resolver: zodResolver(etransferEditForm),
    defaultValues: {
      account_holder: selectedItem?.account_holder,
      email: selectedItem?.email,
      is_active: selectedItem?.is_active,
    },
  });

  useEffect(() => {
    editForm.reset({
      account_holder: selectedItem?.account_holder,
      email: selectedItem?.email,
      is_active: selectedItem?.is_active,
    });
  }, [selectedItem, editForm]);

  const onEditSubmit = async (values: EtransferEditFormType) => {
    if (!selectedItem || !selectedItem.id) {
      toast.error('No E-transfer account selected for editing.');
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
