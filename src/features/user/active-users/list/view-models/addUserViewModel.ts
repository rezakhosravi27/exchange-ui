import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { useCreateUser } from '../services/addUser';
import { USERS_KEY } from '../services/getUsers';
import { addUserSchema } from '../schemas/addUser.schema';
import type z from 'zod';
import { handleError } from '@/shared/errors/handleError';

type AddUserViewModel = {
  onDialogOpenChange?: (open: boolean) => void;
};

const addUserViewModel = ({ onDialogOpenChange }: AddUserViewModel) => {
  const queryClient = useQueryClient();

  const createUserMutation = useCreateUser({
    onSuccess: () => {
      toast.success('User created');
      queryClient.invalidateQueries({ queryKey: [USERS_KEY] });
      onDialogOpenChange?.(false);
    },
    onError: (error) => {
      handleError<z.infer<typeof addUserSchema>>(error, {
        setError: addUserForm.setError,
      });
    },
  });

  const addUserForm = useForm<z.infer<typeof addUserSchema>>({
    resolver: zodResolver(addUserSchema),
  });

  const onUserAddSubmit = (values: z.infer<typeof addUserSchema>) => {
    createUserMutation.mutate(values);
  };

  const onCancel = () => {
    addUserForm.reset();
    onDialogOpenChange?.(false);
  };

  return { addUserForm, onUserAddSubmit, createUserMutation, onCancel };
};

export default addUserViewModel;
