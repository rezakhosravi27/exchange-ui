import { useEffect } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useGetOldTradeTransactions } from '../services/getOldTradeTransactions';
import useListTableColumns from '../hooks/useListTableColumns';
import type { Dispatch, SetStateAction } from 'react';
import type { PaginationState } from '@tanstack/react-table';
import type { OldFiltersFormType } from '../types/filtersForm.type';

type ListViewModelProps = {
  filters: OldFiltersFormType;
  pagination: PaginationState;
  setPagination: Dispatch<SetStateAction<PaginationState>>;
};

const listViewModel = ({
  filters,
  pagination,
  setPagination,
}: ListViewModelProps) => {
  const transactionsResponse = useGetOldTradeTransactions({ pagination, filters });

  useEffect(() => {
    if (transactionsResponse.data?.meta) {
      setPagination({
        pageIndex: transactionsResponse.data?.meta?.current_page - 1,
        pageSize: transactionsResponse.data?.meta.per_page,
      });
    }
  }, [transactionsResponse.data?.meta]);

  const { columns } = useListTableColumns();

  const table = useReactTable({
    data: transactionsResponse.data?.data || [],
    columns,
    pageCount: transactionsResponse.data?.meta?.total_pages || -1,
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

  return { transactionsResponse, table };
};

export default listViewModel;
