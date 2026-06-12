import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useDeleteUser } from '../services/deleteUser';
import { USERS_KEY } from '../services/getUsers';

type DeleteUserViewModelProps = {
  id: number | undefined;
};

const deleteUserViewModel = ({ id }: DeleteUserViewModelProps) => {
  const queryClient = useQueryClient();
  const deleteUserMutation = useDeleteUser({
    onSuccess: () => {
      toast.success('User deleted');
      queryClient.invalidateQueries({ queryKey: [USERS_KEY] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onDelete = () => {
    if (!id) {
      toast.error('Id user not found');
      return;
    }

    deleteUserMutation.mutate(id);
  };

  return { deleteUserMutation, onDelete };
};

export default deleteUserViewModel;
