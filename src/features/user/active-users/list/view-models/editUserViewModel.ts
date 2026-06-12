import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { USERS_KEY } from '../services/getUsers';
import { editUserSchema } from '../schemas/editUser.schema';
import { useEditUser } from '../services/editUser';
import type z from 'zod';
import type { UserType } from '../../../shared/types/user.type';
import { handleError } from '@/shared/errors/handleError';

type EditUserViewModelProps = {
  selectedItem: UserType | null;
  onDialogOpenChange: (open: boolean) => void;
};

const editUserViewModel = ({
  selectedItem,
  onDialogOpenChange,
}: EditUserViewModelProps) => {
  const queryClient = useQueryClient();

  const editUserMutation = useEditUser({
    onSuccess: () => {
      toast.success('User updated');
      queryClient.invalidateQueries({ queryKey: [USERS_KEY] });
      onDialogOpenChange(false);
    },
    onError: (error) => {
      handleError<z.infer<typeof editUserSchema>>(error, {
        setError: editUserForm.setError,
      });
    },
  });

  const editUserForm = useForm<z.infer<typeof editUserSchema>>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      first_name: selectedItem?.first_name,
      last_name: selectedItem?.last_name,
      email: selectedItem?.email,
      mobile_number: selectedItem?.mobile_number,
      national_code: selectedItem?.national_code,
      role: selectedItem?.role?.[0],
      username: selectedItem?.username,
    },
  });

  useEffect(() => {
    editUserForm.reset({
      first_name: selectedItem?.first_name,
      last_name: selectedItem?.last_name,
      email: selectedItem?.email,
      mobile_number: selectedItem?.mobile_number,
      national_code: selectedItem?.national_code,
      role: selectedItem?.role?.[0],
      username: selectedItem?.username,
    });
  }, [selectedItem]);

  const onUserEditSubmit = (values: z.infer<typeof editUserSchema>) => {
    if (!selectedItem || !selectedItem.id) {
      toast.error('No user selected for editing.');
      return;
    }

    return editUserMutation.mutateAsync({
      id: selectedItem.id,
      ...values,
    });
  };

  return { editUserForm, onUserEditSubmit, editUserMutation };
};

export default editUserViewModel;
