import { useEffect, useMemo, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useGetZelleAccounts } from '../services/getZelleAccounts';
import useListTableColumns from '../hooks/useListTableColumns';
import type { PaginationState } from '@tanstack/react-table';
import type { ZelleItemType } from '../types/zelleItem.type';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { ZelleAccountsFilters } from '../services/getZelleAccounts';

type ListViewModelProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (zelleItem: ZelleItemType) => void;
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

  const normalizedFilters = useMemo<ZelleAccountsFilters>(() => {
    return {
      mobile_number: filters.mobile_number?.trim() || undefined,
      email: filters.email?.trim() || undefined,
      id_number: filters.id_number?.trim() || undefined,
    };
  }, [filters.email, filters.id_number, filters.mobile_number]);

  const zelleResponse = useGetZelleAccounts(pagination, normalizedFilters);

  useEffect(() => {
    if (zelleResponse.data?.pagination) {
      setPagination({
        pageIndex: zelleResponse.data.pagination.current_page - 1,
        pageSize: zelleResponse.data.pagination.per_page,
      });
    }
  }, [zelleResponse.data?.pagination]);

  const onSelectDeleteOption = (row: ZelleItemType) => {
    setDeleteConfirmDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectEditOption = (row: ZelleItemType) => {
    setEditDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectDetailsOption = (row: ZelleItemType) => {
    setDetailsSheetOpen(true);
    handleSelectedItem(row);
  };

  const { columns } = useListTableColumns({
    onSelectDeleteOption,
    onSelectEditOption,
    onSelectDetailsOption,
  });

  const table = useReactTable({
    data: zelleResponse.data?.data || [],
    columns,
    pageCount: zelleResponse.data?.pagination?.total_pages || -1,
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

  return { zelleResponse, table };
};

export default listViewModel;
