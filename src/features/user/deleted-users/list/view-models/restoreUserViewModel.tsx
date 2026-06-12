import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useRestoreUser } from '../services/restoreUser';
import { DELETED_USERS_KEY } from '../services/getDeletedUsers';

type RestoreUserViewModelProps = {
  id: number | undefined;
};

const restoreUserViewModel = ({ id }: RestoreUserViewModelProps) => {
  const queryClient = useQueryClient();

  const restoreUserMutation = useRestoreUser({
    onSuccess: () => {
      toast.success('User restored successfully');
      queryClient.invalidateQueries({ queryKey: [DELETED_USERS_KEY] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const onRestore = () => {
    if (!id) {
      toast.error('User ID is undefined');
      return;
    }

    restoreUserMutation.mutate(id);
  };

  return { restoreUserMutation, onRestore };
};

export default restoreUserViewModel;
