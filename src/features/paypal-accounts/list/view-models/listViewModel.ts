import { useEffect, useState } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useGetPaypals } from '../services/getPaypals';
import useListTableColumns from '../hooks/useListTableColumns';
import type { PaginationState } from '@tanstack/react-table';
import type { PaypalType } from '../types/paypal.type';
import type { FiltersFormType } from '../types/filtersForm.type';

type ListViewModelProps = {
  setDeleteConfirmDialogOpen: (open: boolean) => void;
  setEditDialogOpen: (open: boolean) => void;
  setDetailsSheetOpen: (open: boolean) => void;
  handleSelectedItem: (paypal: PaypalType) => void;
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

  const paypalResponse = useGetPaypals({ pagination, filters });

  useEffect(() => {
    if (paypalResponse.data?.pagination) {
      setPagination({
        pageIndex: paypalResponse.data.pagination.current_page - 1,
        pageSize: paypalResponse.data.pagination.per_page,
      });
    }
  }, [paypalResponse.data?.pagination]);

  const onSelectDeleteOption = (row: PaypalType) => {
    setDeleteConfirmDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectEditOption = (row: PaypalType) => {
    setEditDialogOpen(true);
    handleSelectedItem(row);
  };
  const onSelectDetailsOption = (row: PaypalType) => {
    setDetailsSheetOpen(true);
    handleSelectedItem(row);
  };

  const { columns } = useListTableColumns({
    onSelectDeleteOption,
    onSelectEditOption,
    onSelectDetailsOption,
  });

  const table = useReactTable({
    data: paypalResponse.data?.data || [],
    columns,
    pageCount: paypalResponse.data?.pagination?.total_pages || -1,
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

  return { paypalResponse, table };
};

export default listViewModel;
