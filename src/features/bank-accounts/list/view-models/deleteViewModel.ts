import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { BANK_ACCOUNTS_KEY } from '../services/getBankAccounts';
import { useDelete } from '../services/deleteBank';

type DeleteViewModelProps = {
  id: number | undefined;
};

const deleteViewModel = ({ id }: DeleteViewModelProps) => {
  const queryClient = useQueryClient();

  const deleteMutation = useDelete({
    onSuccess: () => {
      toast.success('Bank account deleted');
      queryClient.invalidateQueries({ queryKey: [BANK_ACCOUNTS_KEY] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onDelete = () => {
    if (!id) {
      toast.error('Id paypal account not found');
      return;
    }

    deleteMutation.mutate(id);
  };

  return { deleteMutation, onDelete };
};

export default deleteViewModel;
