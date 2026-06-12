import { useState } from 'react';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { PaginationState } from '@tanstack/react-table';
import type { TradeTransactionItem } from '../types/tradeTransactionItem.type';

const rootViewModel = () => {
  // #region  state
  const [isAddDialogOpen, setIsAddDialogOpen] = useState<boolean>(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState<boolean>(false);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [filterValues, setFilterValues] = useState<FiltersFormType>({
    include_accounts: true,
  });
  const [selectedTransaction, setSelectedTransaction] =
    useState<TradeTransactionItem | null>(null);
  // #endregion

  // #region handlers
  const setAddDialogOpen = (open: boolean) => setIsAddDialogOpen(open);
  const resetSelection = () => setSelectedTransaction(null);
  const setEditDialogOpen = (open: boolean) => {
    setIsEditDialogOpen(open);
    if (!open) {
      resetSelection();
    }
  };
  const setDeleteDialogOpen = (open: boolean) => {
    setIsDeleteDialogOpen(open);
    if (!open) {
      resetSelection();
    }
  };
  const applyFilters = (filters: FiltersFormType) =>
    setFilterValues({ ...filters, include_accounts: true });
  const openEditDialog = (transaction: TradeTransactionItem) => {
    setSelectedTransaction(transaction);
    setIsEditDialogOpen(true);
  };
  const openDeleteDialog = (transaction: TradeTransactionItem) => {
    setSelectedTransaction(transaction);
    setIsDeleteDialogOpen(true);
  };
  // #endregion

  return {
    filters: {
      applyFilters,
      filterValues,
    },
    pagination: {
      pagination,
      setPagination,
    },
    dialogs: {
      isAddDialogOpen,
      setAddDialogOpen,
      isEditDialogOpen,
      setEditDialogOpen,
      openEditDialog,
      isDeleteDialogOpen,
      setDeleteDialogOpen,
      openDeleteDialog,
    },
    selection: {
      selectedTransaction,
      setSelectedTransaction,
    },
  };
};

export default rootViewModel;
