import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { PAYPALS_KEY } from '../services/getPaypals';
import { useDeletePaypal } from '../services/deletePaypal';

type DeleteViewModelProps = {
  id: number | undefined;
};

const deleteViewModel = ({ id }: DeleteViewModelProps) => {
  const queryClient = useQueryClient();

  const deleteMutation = useDeletePaypal({
    onSuccess: () => {
      toast.success('Paypal account deleted');
      queryClient.invalidateQueries({ queryKey: [PAYPALS_KEY] });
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
