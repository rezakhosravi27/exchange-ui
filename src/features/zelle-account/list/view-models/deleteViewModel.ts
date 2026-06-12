import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ZELLE_ACCOUNTS_KEY } from '../services/getZelleAccounts';
import { useDeleteZelleAccount } from '../services/deleteZelle';

type DeleteViewModelProps = {
  id: number | undefined;
};

const deleteViewModel = ({ id }: DeleteViewModelProps) => {
  const queryClient = useQueryClient();

  const deleteMutation = useDeleteZelleAccount({
    onSuccess: () => {
      toast.success('Zelle account deleted');
      queryClient.invalidateQueries({ queryKey: [ZELLE_ACCOUNTS_KEY] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onDelete = () => {
    if (!id) {
      toast.error('Zelle account id not found');
      return;
    }

    deleteMutation.mutate(id);
  };

  return { deleteMutation, onDelete };
};

export default deleteViewModel;
