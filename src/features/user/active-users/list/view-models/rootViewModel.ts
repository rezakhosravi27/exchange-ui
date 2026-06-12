import { useState } from 'react';
import type { UserType } from '../../../shared/types/user.type';

const rootViewModel = () => {
  // #region  state
  const [isAddDialogOpen, setIsAddDialogOpen] = useState<boolean>(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);
  const [isDeleteConfirmDialogOpen, setIsDeleteConfirmDialogOpen] =
    useState<boolean>(false);
  const [isDetailsSheetOpen, setIsDetailsSheetOpen] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<UserType | null>(null);
  // #endregion

  // #region handlers
  const handleSelectedItem = (user: UserType) => setSelectedItem(user);

  const setDetailsSheetOpen = (open: boolean) => setIsDetailsSheetOpen(open);
  const setAddDialogOpen = (open: boolean) => setIsAddDialogOpen(open);
  const setEditDialogOpen = (open: boolean) => setIsEditDialogOpen(open);
  const setDeleteConfirmDialogOpen = (open: boolean) =>
    setIsDeleteConfirmDialogOpen(open);
  // #endregion

  return {
    dialogs: {
      isAddDialogOpen,
      setAddDialogOpen,
      isEditDialogOpen,
      setEditDialogOpen,
      isDeleteConfirmDialogOpen,
      setDeleteConfirmDialogOpen,
    },
    sheets: {
      isDetailsSheetOpen,
      setDetailsSheetOpen,
    },
    handleSelectedItem,
    selectedItem,
  };
};

export default rootViewModel;
