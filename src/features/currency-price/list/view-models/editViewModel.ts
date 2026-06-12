import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { CURRENCY_PRICES_KEY } from '../services/getCurrencyPrices';
import { useEdit } from '../services/editCurrencyPrice';
import { currencyPriceEditFormSchema } from '../schemas/currencyPriceEditForm.schema';
import type { CurrencyPriceType } from '../types/currencyPrice.type';
import type { CurrencyPriceEditFormType } from '../types/currencyPriceEditForm.type';
import { handleError } from '@/shared/errors/handleError';

type EditUserViewModelProps = {
  selectedItem: CurrencyPriceType | null;
  onDialogOpenChange: (open: boolean) => void;
};

const editViewModel = ({
  selectedItem,
  onDialogOpenChange,
}: EditUserViewModelProps) => {
  const queryClient = useQueryClient();

  const editMutation = useEdit({
    onSuccess: () => {
      toast.success('Currency Price updated');
      queryClient.invalidateQueries({ queryKey: [CURRENCY_PRICES_KEY] });
      onDialogOpenChange(false);
    },
    onError: (error) => {
      handleError<CurrencyPriceEditFormType>(error, {
        setError: editForm.setError,
      });
    },
  });

  const editForm = useForm<CurrencyPriceEditFormType>({
    resolver: zodResolver(currencyPriceEditFormSchema),
    defaultValues: {
      buy_price: selectedItem?.buy_price,
      sell_price: selectedItem?.sell_price,
    },
  });

  useEffect(() => {
    editForm.reset({
      buy_price: selectedItem?.buy_price,
      sell_price: selectedItem?.sell_price,
    });
  }, [selectedItem]);

  const onEditSubmit = async (values: CurrencyPriceEditFormType) => {
    if (!selectedItem || !selectedItem.id) {
      toast.error('No currency selected for editing.');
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
