import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ETRANSFER_ACCOUNTS_KEY } from '../services/getEtransferAccounts';
import { useDeleteEtransferAccount } from '../services/deleteEtransfer';

type DeleteViewModelProps = {
  id: number | undefined;
};

const deleteViewModel = ({ id }: DeleteViewModelProps) => {
  const queryClient = useQueryClient();

  const deleteMutation = useDeleteEtransferAccount({
    onSuccess: () => {
      toast.success('E-transfer account deleted');
      queryClient.invalidateQueries({ queryKey: [ETRANSFER_ACCOUNTS_KEY] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onDelete = () => {
    if (!id) {
      toast.error('E-transfer account id not found');
      return;
    }

    deleteMutation.mutate(id);
  };

  return { deleteMutation, onDelete };
};

export default deleteViewModel;
