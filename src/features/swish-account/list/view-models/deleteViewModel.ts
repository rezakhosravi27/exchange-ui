import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { SWISH_ACCOUNTS_KEY } from '../services/getSwishAccounts';
import { useDeleteSwishAccount } from '../services/deleteSwish';

type DeleteViewModelProps = {
  id: number | undefined;
};

const deleteViewModel = ({ id }: DeleteViewModelProps) => {
  const queryClient = useQueryClient();

  const deleteMutation = useDeleteSwishAccount({
    onSuccess: () => {
      toast.success('Swish account deleted');
      queryClient.invalidateQueries({ queryKey: [SWISH_ACCOUNTS_KEY] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onDelete = () => {
    if (!id) {
      toast.error('Swish account id not found');
      return;
    }

    deleteMutation.mutate(id);
  };

  return { deleteMutation, onDelete };
};

export default deleteViewModel;
