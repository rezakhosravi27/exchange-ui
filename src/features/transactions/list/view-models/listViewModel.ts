import { useEffect } from 'react';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { useGetTradeTransactions } from '../services/getTradeTransactions';
import useListTableColumns from '../hooks/useListTableColumns';
import type { Dispatch, SetStateAction } from 'react';
import type { PaginationState } from '@tanstack/react-table';
import type { FiltersFormType } from '../types/filtersForm.type';
import type { TradeTransactionItem } from '../types/tradeTransactionItem.type';

type ListViewModelProps = {
  filters: FiltersFormType;
  pagination: PaginationState;
  setPagination: Dispatch<SetStateAction<PaginationState>>;
  onSelectEdit?: (transaction: TradeTransactionItem) => void;
  onSelectDelete?: (transaction: TradeTransactionItem) => void;
};

const listViewModel = ({
  filters,
  pagination,
  setPagination,
  onSelectEdit,
  onSelectDelete,
}: ListViewModelProps) => {
  const transactionsResponse = useGetTradeTransactions({ pagination, filters });

  useEffect(() => {
    if (transactionsResponse.data?.meta) {
      setPagination({
        pageIndex: transactionsResponse.data?.meta?.current_page - 1,
        pageSize: transactionsResponse.data?.meta.per_page,
      });
    }
  }, [transactionsResponse.data?.meta]);

  const { columns } = useListTableColumns({
    onSelectEditOption: onSelectEdit,
    onSelectDeleteOption: onSelectDelete,
  });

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
