import { useEffect, useMemo, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useGetEtransferAccounts } from '../services/getEtransferAccounts';
import useListTableColumns from '../hooks/useListTableColumns';
import type { PaginationState } from '@tanstack/react-table';
import type { EtransferItemType } from '../types/etransferItem.type';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { EtransferAccountsFilters } from '../services/getEtransferAccounts';

type ListViewModelProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (etransferItem: EtransferItemType) => void;
  filters: FiltersFormType;
};

const listViewModel = ({
  handleSelectedItem,
  setDeleteConfirmDialogOpen,
  setDetailsSheetOpen,
  setEditDialogOpen,
  filters,
}: ListViewModelProps) => {
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const normalizedFilters = useMemo<EtransferAccountsFilters>(() => {
    return {
      mobile_number: filters.mobile_number?.trim() || undefined,
      id_number: filters.id_number?.trim() || undefined,
      email: filters.email?.trim() || undefined,
    };
  }, [filters.email, filters.id_number, filters.mobile_number]);

  const etransferResponse = useGetEtransferAccounts(pagination, normalizedFilters);

  useEffect(() => {
    if (etransferResponse.data?.pagination) {
      setPagination({
        pageIndex: etransferResponse.data.pagination.current_page - 1,
        pageSize: etransferResponse.data.pagination.per_page,
      });
    }
  }, [etransferResponse.data?.pagination]);

  const onSelectDeleteOption = (row: EtransferItemType) => {
    setDeleteConfirmDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectEditOption = (row: EtransferItemType) => {
    setEditDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectDetailsOption = (row: EtransferItemType) => {
    setDetailsSheetOpen(true);
    handleSelectedItem(row);
  };

  const { columns } = useListTableColumns({
    onSelectDeleteOption,
    onSelectEditOption,
    onSelectDetailsOption,
  });

  const table = useReactTable({
    data: etransferResponse.data?.data || [],
    columns,
    pageCount: etransferResponse.data?.pagination?.total_pages || -1,
    state: {
      pagination,
    },
    manualPagination: true,
    getRowId: (row) => row?.id?.toString() || '',
    enableRowSelection: true,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return { etransferResponse, table };
};

export default listViewModel;
