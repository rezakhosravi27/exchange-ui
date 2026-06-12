import { useState } from 'react';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { EtransferItemType } from '../types/etransferItem.type';
import { useGetCostumers } from '@/features/costumers/list/services/getCostumers';

const rootViewModel = () => {
  // #region  state
  const [isAddDialogOpen, setIsAddDialogOpen] = useState<boolean>(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);
  const [isDeleteConfirmDialogOpen, setIsDeleteConfirmDialogOpen] =
    useState<boolean>(false);
  const [isDetailsSheetOpen, setIsDetailsSheetOpen] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<EtransferItemType | null>(
    null,
  );
  const [filterValues, setFilterValues] = useState<FiltersFormType>({
    mobile_number: '',
    id_number: '',
    email: '',
  });
  // #endregion

  // Fetchers
  useGetCostumers({ pagination: { pageIndex: 0, pageSize: 10000 } });

  // #region handlers
  const handleSelectedItem = (etransferItem: EtransferItemType) =>
    setSelectedItem(etransferItem);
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
