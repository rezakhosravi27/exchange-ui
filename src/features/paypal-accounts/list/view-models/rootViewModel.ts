import { useState } from 'react';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { PaypalType } from '../types/paypal.type';

const rootViewModel = () => {
  // #region  state
  const [isAddDialogOpen, setIsAddDialogOpen] = useState<boolean>(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);
  const [isDeleteConfirmDialogOpen, setIsDeleteConfirmDialogOpen] =
    useState<boolean>(false);
  const [isDetailsSheetOpen, setIsDetailsSheetOpen] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<PaypalType | null>(null);
  const [filterValues, setFilterValues] = useState<FiltersFormType>({
    email: '',
    id_number: '',
    mobile_number: '',
  });
  // #endregion

  // #region handlers
  const handleSelectedItem = (paypal: PaypalType) => setSelectedItem(paypal);
  const setDetailsSheetOpen = (open: boolean) => setIsDetailsSheetOpen(open);
  const setAddDialogOpen = (open: boolean) => setIsAddDialogOpen(open);
  const setEditDialogOpen = (open: boolean) => setIsEditDialogOpen(open);
  const setDeleteConfirmDialogOpen = (open: boolean) =>
    setIsDeleteConfirmDialogOpen(open);
  const applyFilters = (filters: FiltersFormType) => setFilterValues(filters);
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
    filters: {
      applyFilters,
      filterValues,
    },
    handleSelectedItem,
    selectedItem,
  };
};

export default rootViewModel;
