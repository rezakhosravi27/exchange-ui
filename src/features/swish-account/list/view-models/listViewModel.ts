import { useEffect, useMemo, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useGetSwishAccounts } from '../services/getSwishAccounts';
import useListTableColumns from '../hooks/useListTableColumns';
import type { PaginationState } from '@tanstack/react-table';
import type { SwishItemType } from '../types/swishItem.type';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { SwishAccountsFilters } from '../services/getSwishAccounts';

type ListViewModelProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (swishItem: SwishItemType) => void;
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

  const normalizedFilters = useMemo<SwishAccountsFilters>(() => {
    return {
      mobile_number: filters.mobile_number?.trim() || undefined,
      email: filters.email?.trim() || undefined,
      id_number: filters.id_number?.trim() || undefined,
    };
  }, [filters.email, filters.id_number, filters.mobile_number]);

  const swishResponse = useGetSwishAccounts(pagination, normalizedFilters);

  useEffect(() => {
    if (swishResponse.data?.pagination) {
      setPagination({
        pageIndex: swishResponse.data.pagination.current_page - 1,
        pageSize: swishResponse.data.pagination.per_page,
      });
    }
  }, [swishResponse.data?.pagination]);

  const onSelectDeleteOption = (row: SwishItemType) => {
    setDeleteConfirmDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectEditOption = (row: SwishItemType) => {
    setEditDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectDetailsOption = (row: SwishItemType) => {
    setDetailsSheetOpen(true);
    handleSelectedItem(row);
  };

  const { columns } = useListTableColumns({
    onSelectDeleteOption,
    onSelectEditOption,
    onSelectDetailsOption,
  });

  const table = useReactTable({
    data: swishResponse.data?.data || [],
    columns,
    pageCount: swishResponse.data?.pagination?.total_pages || -1,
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

  return { swishResponse, table };
};

export default listViewModel;
