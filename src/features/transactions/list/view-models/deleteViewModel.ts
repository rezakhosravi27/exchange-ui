import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useDeleteTradeTransaction } from '../services/deleteTradeTransaction';
import { TRADE_TRANSACTIONS_KEY } from '../services/getTradeTransactions';

type DeleteViewModelProps = {
  id?: string;
  onDialogOpenChange: (open: boolean) => void;
};

const deleteViewModel = ({ id, onDialogOpenChange }: DeleteViewModelProps) => {
  const queryClient = useQueryClient();

  const deleteMutation = useDeleteTradeTransaction({
    onSuccess: () => {
      toast.success('Transaction deleted');
      queryClient.invalidateQueries({ queryKey: [TRADE_TRANSACTIONS_KEY] });
      onDialogOpenChange(false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onDelete = () => {
    if (!id) {
      toast.error('Transaction not found');
      return;
    }

    deleteMutation.mutate(id);
  };

  return { deleteMutation, onDelete };
};

export default deleteViewModel;
