import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { BANK_ACCOUNTS_KEY } from '../services/getBankAccounts';
import { bankEditFormSchema } from '../schema/bankEditForm.schema';
import { useEdit } from '../services/editBank';
import type { BankAccountType } from '../types/bankAccount.type';
import type { BankEditFormType } from '../types/bankEditForm.type';
import { handleError } from '@/shared/errors/handleError';

type EditUserViewModelProps = {
  selectedItem: BankAccountType | null;
  onDialogOpenChange: (open: boolean) => void;
};

const editViewModel = ({
  selectedItem,
  onDialogOpenChange,
}: EditUserViewModelProps) => {
  const queryClient = useQueryClient();

  const editMutation = useEdit({
    onSuccess: () => {
      toast.success('Bank account updated');
      queryClient.invalidateQueries({ queryKey: [BANK_ACCOUNTS_KEY] });
      onDialogOpenChange(false);
    },
    onError: (error) => {
      handleError<BankEditFormType>(error, {
        setError: editForm.setError,
      });
    },
  });

  const editForm = useForm<BankEditFormType>({
    resolver: zodResolver(bankEditFormSchema),
    defaultValues: {
      account_holder: selectedItem?.account_holder,
      bank_name: selectedItem?.bank_name,
      country_name: selectedItem?.country_name,
      iban: selectedItem?.iban,
      transit_number: selectedItem?.transit_number,
      institution_number: selectedItem?.institution_number,
      account_number: selectedItem?.account_number,
      account_type: selectedItem?.account_type,
      bank_identifier_code: selectedItem?.bank_identifier_code,
      aba_number: selectedItem?.aba_number,
      cc_code_usd: selectedItem?.cc_code_usd,
      card_number: selectedItem?.card_number,
    },
  });

  useEffect(() => {
    editForm.reset({
      account_holder: selectedItem?.account_holder,
      bank_name: selectedItem?.bank_name,
      country_name: selectedItem?.country_name,
      iban: selectedItem?.iban,
      transit_number: selectedItem?.transit_number,
      institution_number: selectedItem?.institution_number,
      account_number: selectedItem?.account_number,
      account_type: selectedItem?.account_type,
      bank_identifier_code: selectedItem?.bank_identifier_code,
      aba_number: selectedItem?.aba_number,
      cc_code_usd: selectedItem?.cc_code_usd,
      card_number: selectedItem?.card_number,
    });
  }, [selectedItem]);

  const onSubmit = async (values: BankEditFormType) => {
    if (!selectedItem || !selectedItem.id) {
      toast.error('No bank selected for editing.');
      return;
    }

    await editMutation.mutateAsync({
      ...values,
      id: selectedItem.id,
    });
  };

  return { editForm, onSubmit, editMutation };
};

export default editViewModel;
