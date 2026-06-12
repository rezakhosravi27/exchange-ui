import { useState } from 'react';
import type { UserType } from '../../../shared/types/user.type';

const rootViewModel = () => {
  // #region  state
  const [isRestoreConfirmDialogOpen, setIsRestoreConfirmDialogOpen] =
    useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<UserType | null>(null);
  // #endregion

  // #region handlers
  const handleSelectedItem = (user: UserType) => setSelectedItem(user);
  const setRestoreConfirmDialogOpen = (open: boolean) =>
    setIsRestoreConfirmDialogOpen(open);
  // #endregion

  return {
    dialogs: {
      isRestoreConfirmDialogOpen,
      setRestoreConfirmDialogOpen,
    },
    handleSelectedItem,
    selectedItem,
  };
};

export default rootViewModel;
